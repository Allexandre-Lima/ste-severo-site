"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, SplitText, CustomEase);

// Curvas do Emil, idênticas às do CSS (--ease-out / --ease-in-out)
CustomEase.create("steOut", "M0,0 C0.23,1 0.32,1 1,1");
CustomEase.create("steInOut", "M0,0 C0.77,0 0.175,1 1,1");

export { gsap, ScrollTrigger, SplitText, useGSAP };
