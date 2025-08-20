"use client";
import { useEffect, useState } from "react";
import CryptoJS from "crypto-js";
import AES from "crypto-js/aes";
import { useLoaderData } from "@remix-run/react";
import { loader } from "~/routes/_index";
import JSEncrypt from "jsencrypt";

interface EncryptedData {
  encryptedData: string;
  encryptedKey: string;
  iv: string;
}

export const useEncryption = () => {
  const { publicKey } = useLoaderData<typeof loader>();

  const [jsEncrypt, setJsEncrypt] = useState<JSEncrypt | null>(null);

  useEffect(() => {
    import("jsencrypt").then((module) => {
      const { JSEncrypt } = module;
      setJsEncrypt(new JSEncrypt());
    });
  }, []);

  const generateRandomString = (length: number): string => {
    const randomBytes = CryptoJS.lib.WordArray.random(length);
    return randomBytes.toString(CryptoJS.enc.Base64);
  };

  const generateRandomHexString = (length: number): string => {
    const bytes = CryptoJS.lib.WordArray.random(length);
    return bytes.toString(CryptoJS.enc.Hex).slice(0, length);
  };

  const encryptData = async (mainPayload: object): Promise<EncryptedData> => {
    if (!jsEncrypt) throw new Error("Encryption library not loaded");

    const secretKey = generateRandomString(16);
    const secretIv = generateRandomHexString(16);
    const key = CryptoJS.enc.Utf8.parse(secretKey);
    const iv = CryptoJS.enc.Utf8.parse(secretIv);
    const cipherText = AES.encrypt(JSON.stringify(mainPayload), key, {
      iv,
      mode: CryptoJS.mode.CBC,
    });

    jsEncrypt.setPublicKey(publicKey);
    const encryptedKey = jsEncrypt.encrypt(secretKey);

    if (!encryptedKey) throw new Error("Encryption failed");

    return {
      encryptedData: cipherText.toString(),
      encryptedKey: encryptedKey.toString(),
      iv: iv.toString(CryptoJS.enc.Base64),
    };
  };

  return { encryptData };
};
