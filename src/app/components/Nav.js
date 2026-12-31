'use client';
import { useState } from 'react';
import Image from 'next/image';
export default function Nav() { const [open, setOpen] = useState(false); return <header className="site-header"><div className="container nav-inner"><a className="wordmark" href="#home" aria-label="Chapsol Networks home" onClick={() => setOpen(false)}><Image className="brand-logo" src="/logo.png" alt="Chapsol Networks" width={180} height={59} priority /></a><button className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i className={open ? 'ri-close-line' : 'ri-menu-line'} aria-hidden="true"/></button><nav id="main-navigation" aria-label="Main navigation" className={open ? 'navigation is-open' : 'navigation'} onKeyDown={e => { if (e.key === 'Escape') {
    setOpen(false);
    document.querySelector('.menu-toggle').focus();
} }}><a href="#services" onClick={() => setOpen(false)}>Solutions</a><a href="#products" onClick={() => setOpen(false)}>Our products</a><a href="#about" onClick={() => setOpen(false)}>About Chapsol</a><a className="button orange nav-cta" href="#contact" onClick={() => setOpen(false)}>Let’s talk <span aria-hidden="true">↗</span></a></nav></div></header>; }
