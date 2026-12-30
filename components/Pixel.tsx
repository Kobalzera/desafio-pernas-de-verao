"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { PIXEL_ID } from "../lib/config.ts";
import { rastrear } from "../lib/rastreio.ts";
export function Pixel() {
  const rota = usePathname(), primeira = useRef(true);
  // A área do aluno fica fora do pixel: a URL tem o token de acesso.
  const fora = rota.startsWith("/plano");
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return; }
    if (!fora) rastrear("PageView");
  }, [rota, fora]);
  if (!PIXEL_ID || fora) return null;
  return <Script id="pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('set','autoConfig',false,${JSON.stringify(PIXEL_ID)});fbq('init',${JSON.stringify(PIXEL_ID)});fbq('track','PageView');`}</Script>;
}
