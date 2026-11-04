/**
 * Single place where GSAP and its plugins are registered, so every component
 * imports the same configured instance (avoids double registration and keeps
 * tree-shaking predictable).
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin, useGSAP)

export { gsap, ScrollTrigger, SplitText, useGSAP }
