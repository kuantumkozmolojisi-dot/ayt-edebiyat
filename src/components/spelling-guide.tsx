"use client";

import { useMemo, useState } from "react";
import { Search, BookOpen, Sparkles, ExternalLink, BookText, ListChecks } from "lucide-react";

type WordEntry = {
  correct: string;
  category: "Tek sözcük" | "Bitişik / ayrı" | "Özel ad / ifade" | "Anlam ayrımı";
  sources: string[];
  priority: boolean;
};
type RuleEntry = {
  id: string;
  category: string;
  title: string;
  summary: string;
  examples: string[];
  note: string;
};
type ViewMode = "words" | "rules";

const wordEntries: WordEntry[] = [
  {
    "correct": "21 Mart Cumartesi",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "aciz",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "âciz",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "açıkgöz",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "açıortay",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "aferin",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "affedersiniz",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "affetmek",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "aforoz",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ağır aksak",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "ağustos böceği",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "aidat",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "aklı sıra",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "akşamüstü",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "alabalık",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "alem",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "âlem",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "Ali amca",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ambar",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "anaokulu",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "anekdot",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "anneanne",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Antep fıstığı",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "antlaşma",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "antrenman",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "apaçık",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "apandisit",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ara söz",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "arabesk",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "araz",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "âraz",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "art arda",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "aslan",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ateşkes",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ayaküstü",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ayırt etmek",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Ayşegül Hanım",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Azerbaycan",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "baş başa",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "başhekim",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "başöğretmen",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "başvurmak",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "bekar",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "bekâr",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "berat",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "beyefendi",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "beyzbol",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "bilinçaltı",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "binbir",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "bir an",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "bir takım",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "biraz",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "birbiri",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "birçok",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "birdenbire",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "birkaç",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "birtakım",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "bisküvi",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "bitirivermek",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "bordro",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "bozayı",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "brüt",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "bugün",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "bülbülyuvası",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "cambaz",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "cefakâr",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "cefakeş",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "ceviz",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "cüzzam",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Çanakkale Boğazı",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çember",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çevrim içi",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "çiğ",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çikolata",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çiy",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çok",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "çöpçatan",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "dağ evi",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "darağacı",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "defetmek",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "değnek",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "dekorasyon",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "depremzede",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "dershane",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "dev aynası",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "dil bilimi",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "distribütör",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Doğu Anadolu",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "doğumevi",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Doktor Mehmet Bey",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "doküman",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "doyulmayan",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "doyumsuz",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "dövmek",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "eczane",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "egzoz",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "emretmek",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "enstitü",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "entelektüel",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "erozyon",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "eşofman",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "etken",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "etkin",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "fark etmek",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "fizikötesi",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "flüt",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "gardırop",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "gecekondu",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "gelişigüzel",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "gitgide",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "gökyüzü",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "gözaltı",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "grup",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "günaydın",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "güneydoğu",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "güngörmüş",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "güpegündüz",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "güvenoyu",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hafta sonu",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "hak",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "hâk",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "hak etmek",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "halüsinasyon",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hanımefendi",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hapşırmak",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hastane",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hemşehri",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "her bir",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "her biri",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "her ne kadar",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "her şey",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "her yer",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "herhangi bir",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "herkes",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "hiçbir",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "hiçbir şey",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "hoparlör",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "hoşgörü",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hoşsohbet",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Hristiyan",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "huzurevi",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "hülya",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ıstırap",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "içgüdü",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ikide bir",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ilgili",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "ilişkin",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "illüzyon",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "inisiyatif",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "insanoğlu",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "iskonto",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ispat",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "jeneratör",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kalemtıraş",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "kalorifer",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kampüs",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kamuflaj",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kanepe",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kangren",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kanun",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "kânun",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "kapitülasyon",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kar topu",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kara yolu",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "karakter",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "karasinek",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "karmakarışık",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "karnabahar",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "karşılık",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "karşın",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "kavanoz",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kaybolmak",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "kayısı",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kıkırdak",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kılavuz",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "kibrit",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "kirpik",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "kitabevi",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "kolonya",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "komiser",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kontör",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "konuksever",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Konya Ovası",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kooperatif",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "köpek balığı",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "kral",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kravat",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "kurdele",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kuru yemiş",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Kuzey Avrupa",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "laboratuvar",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "lakırtı",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "lam",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "lâm",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "laubali",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "maalesef",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "makine",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "matbaa",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "materyal",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "maydanoz",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "menfaat",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "menü",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "mesai",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "meşruiyet",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "meşrutiyet",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "metot",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "meyve",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "mirasyedi",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "misafirperver",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "mülteci",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "müracaat",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "mürteci",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "not etmek",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "okuryazar",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "olağanüstü",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "oldukça",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "oratoryo",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "orijinal",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "otuz beş",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "öğleyin",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "öğrenim",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "öğretim",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "öngörmek",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "övmek",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "pantolon",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "paragraf",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "parantez",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "pardösü",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "pastane",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "pek çok",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "perhiz",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "peşi sıra",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "peyzaj",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "pijama",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "plaj",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "poğaça",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "polisevi",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "potansiyel",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "program",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "psikolojik",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "rast gelmek",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "rastgele",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "rastlamak",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "reddetmek",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "sabretmek",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "sanatsever",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "sandviç",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "sapsarı",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "sarımsak",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "sezaryen",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "sırılsıklam",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "sivrisinek",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "sömestir",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "stajyer",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "suçiçeği",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "suçüstü",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "sus pus",
    "category": "Bitişik / ayrı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "sürpriz",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "şampuan",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "şoför",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "takdir",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "tasfiye",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "tavsiye",
    "category": "Anlam ayrımı",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "tavşankanı",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "tazyik",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "terk etmek",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "tespih",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "tıraş",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "tişört",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "travma",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "tutkal",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "Tuz Gölü",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "tümevarım",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Türkçenin",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Türkiye’nin batısı",
    "category": "Özel ad / ifade",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "uluslararası",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "unvan",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "üslup",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "vadetmek",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "varsayım",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "vazgeçmek",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "vejetaryen",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "veya",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "vurdumduymaz",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ya da",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yalıçapkını",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yalnız",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "yanlış",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yapboz",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yarımada",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "yemekhane",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "yer altı",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yeryüzü",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "yılbaşı",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "yumuşak",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yurt içi",
    "category": "Bitişik / ayrı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yüzüstü",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "zannetmek",
    "category": "Tek sözcük",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "zarafet",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "zatürre",
    "category": "Tek sözcük",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  }
];
const ruleEntries: RuleEntry[] = [
  {
    "id": "alphabet",
    "category": "Ses, harf ve alfabe",
    "title": "Türk alfabesi ve harflerin yazımı",
    "summary": "Türk alfabesi 29 harften oluşur. Büyük-küçük harf eşleşmelerini ve Türkçeye özgü I/İ ayrımını doğru kullan.",
    "examples": [
      "I → ı: ışık, ılık",
      "İ → i: incelik, İzmir",
      "Ç, Ğ, Ö, Ş, Ü harflerini atlama."
    ],
    "note": "Özel adları ve kısaltmaları yazarken büyük-küçük harf biçimini koru."
  },
  {
    "id": "sounds",
    "category": "Ses, harf ve alfabe",
    "title": "Ünlü uyumu ve eklerin yazılışı",
    "summary": "Ekler çoğu zaman kelimenin son ünlüsüne ve son sesine göre biçimlenir. Büyük ünlü uyumu kalınlık-incelik, küçük ünlü uyumu düzlük-yuvarlaklık ilişkisine dayanır.",
    "examples": [
      "kitap + -da → kitapta",
      "ev + -de → evde",
      "ağaç + -ı → ağacı",
      "burun + -u → burnu"
    ],
    "note": "Her kelime ses uyumuna eksiksiz uymaz; yerleşik istisnalar sözlükten kontrol edilir."
  },
  {
    "id": "de",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Bağlaç olan de / da ayrı yazılır",
    "summary": "“Dahi, bile” anlamındaki de/da ayrı yazılır; kendinden önceki kelimeye kesme işaretiyle bağlanmaz. Bağlaç asla te/ta biçimine dönüşmez.",
    "examples": [
      "Ben de geliyorum.",
      "Kitabı da okudum.",
      "Gidip de görmelisin.",
      "Ya da"
    ],
    "note": "“Evde kaldım.” cümlesindeki -de ise bulunma hâli ekidir ve bitişik yazılır."
  },
  {
    "id": "locative",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Bulunma hâli eki -da / -de / -ta / -te bitişik",
    "summary": "Bir yerde bulunma anlamı veren hâl eki kelimeye bitişik yazılır. Ünsüz benzeşmesi nedeniyle -ta/-te biçimi kullanılabilir.",
    "examples": [
      "okulda, evde, sınıfta, sokakta",
      "Ankara'da yaşıyor.",
      "Kitapta bu bilgi var."
    ],
    "note": "Bağlaç ve ek ayrımını anlam üzerinden yap: “Ben de” ayrı, “bende” bitişik yazılır."
  },
  {
    "id": "ki",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Bağlaç olan ki genellikle ayrı yazılır",
    "summary": "Cümleleri veya yargıları bağlayan ki ayrı yazılır. Kalıplaşmış bazı örnekler bitişiktir.",
    "examples": [
      "Biliyorum ki başaracaksın.",
      "Demek ki doğruymuş.",
      "Kaldı ki bunu konuştuk.",
      "Bitişik istisnalar: belki, çünkü, hâlbuki, mademki, meğerki, oysaki, sanki."
    ],
    "note": "İlgi zamiri ve sıfat yapan -ki eki bitişiktir: benimki, evdeki, dünkü."
  },
  {
    "id": "question",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Soru eki mı / mi / mu / mü ayrı yazılır",
    "summary": "Soru eki kendinden önceki kelimeden ayrı yazılır. Sonrasına gelen kişi veya zaman eki soru ekine bitişir.",
    "examples": [
      "Gelecek misin?",
      "Biliyor muyuz?",
      "Çocuk muyum?",
      "Gelecek miydi?",
      "Vaz mı geçtin?"
    ],
    "note": "Soru dışında pekiştirme ve bazı kalıplaşmış kullanımlarda da ayrı yazılır: Güzel mi güzel!"
  },
  {
    "id": "compound-attached",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "Birleşik kelimeler hangi durumlarda bitişik yazılır?",
    "summary": "Birleşme sırasında ses düşmesi, ses türemesi veya ses değişmesi olursa kelimeler genellikle bitişik yazılır. İkinci unsur anlam değişmesine uğradığında da bitişik yazım görülebilir.",
    "examples": [
      "pazar ertesi → pazartesi",
      "ne için → niçin",
      "af + etmek → affetmek",
      "his + etmek → hissetmek",
      "aslan + ağzı → aslanağzı"
    ],
    "note": "Bu başlıkta kuralın istisnaları vardır; birleşik kelimenin TDK yazımı ayrıca kontrol edilmelidir."
  },
  {
    "id": "compound-separated",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "Birleşik kelimeler hangi durumlarda ayrı yazılır?",
    "summary": "Yardımcı fiille kurulan birleşik fiillerde ses düşmesi veya türemesi yoksa ayrı yazılır. Birleşme sırasında anlam değişikliği olmayan birçok tamlama da ayrı yazılır.",
    "examples": [
      "fark etmek, arz etmek, kabul etmek, not etmek",
      "yurt dışı, hafta içi, olağan dışı",
      "ön söz, ön yargı, art niyet, yan etki",
      "ana dili, ana bilim dalı"
    ],
    "note": "Birtakım “bazı” anlamında bitişik; bir takım “ekip/set” anlamında ayrı yazılır."
  },
  {
    "id": "redup",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "İkilemeler ve deyimler ayrı yazılır",
    "summary": "İkilemelerin ve deyimlerin kelimeleri ayrı yazılır. Araya noktalama veya ek getirilmesi bu temel yazımı değiştirmez.",
    "examples": [
      "baş başa, el ele, yan yana, iç içe",
      "art arda, peş peşe, ağır ağır",
      "çoluk çocuk, eski püskü, allak bullak",
      "göz atmak, kulak vermek, çam devirmek"
    ],
    "note": "Gözyaşı gibi anlamca kalıplaşmış bazı kelimeler ise bitişik yazılır; ikileme ile birleşik kelimeyi karıştırma."
  },
  {
    "id": "numbers",
    "category": "Sayıların yazılışı",
    "title": "Sayılar, tarih ve saatler",
    "summary": "Metinde sayılar harfle de yazılabilir. Saat, para, ölçü ve istatistiklerde rakam kullanımı yaygındır. Birden fazla kelimeden oluşan sayılar ayrı yazılır.",
    "examples": [
      "iki yüz elli, bin dokuz yüz",
      "17.30'da, 25 kilogram, 1.500 lira",
      "29 Ekim 1923",
      "Saat 09.15'te başlayacak."
    ],
    "note": "Rakamla yazılan sayılara gelen ekler kesme işaretiyle ayrılır: 2026'da, 8'inci."
  },
  {
    "id": "capital",
    "category": "Büyük harfler ve özel adlar",
    "title": "Büyük harflerin kullanıldığı yerler",
    "summary": "Cümle başları, kişi ve yer adları, kurum adları, millet ve dil adları, kitap ve eser adları ile belirli tarihî ve dinî adlar büyük harfle başlar.",
    "examples": [
      "Mustafa Kemal Atatürk",
      "Türkiye Büyük Millet Meclisi",
      "Türkçe, Türk, İstanbullu",
      "29 Ekim Cumhuriyet Bayramı",
      "Küçük Ağa romanı"
    ],
    "note": "Belirli bir tarihi bildiren ay ve gün adları büyük; genel kullanımda küçük yazılır: 5 Mayıs, mayıs ayında."
  },
  {
    "id": "apostrophe",
    "category": "Büyük harfler ve özel adlar",
    "title": "Kesme işareti ve özel adlara gelen ekler",
    "summary": "Kişi ve yer adlarına gelen çekim ekleri kesmeyle ayrılır. Özel addan türeyen yapım ekleri ve kurum/kuruluş adlarına gelen ekler ise genel olarak kesmeyle ayrılmaz.",
    "examples": [
      "Ankara'ya, Ece'nin, Türkiye'de",
      "Türkçenin gelişimi",
      "Türk Dil Kurumuna başvurdu.",
      "TBMM'nin kararı"
    ],
    "note": "Kurum adlarının tam yazımında kesme kullanma: Türk Dil Kurumuna. Kısaltmalarda ek, kısaltmanın okunuşuna göre gelir."
  },
  {
    "id": "borrowed",
    "category": "Alıntı kelimeler ve özel adlar",
    "title": "Alıntı kelimeler ve yabancı özel adlar",
    "summary": "Türkçeye yerleşmiş alıntı kelimeler Türkçedeki kabul edilmiş yazımlarıyla yazılır. Yabancı özel adların yazımında dil ve ad türüne göre TDK'nin özel kuralları izlenir.",
    "examples": [
      "doküman, egzoz, laboratuvar",
      "orijinal, şoför, eşofman",
      "Yabancı özel adlarda özgün yazım veya Türkçe çevriyazı, dilin kuralına göre belirlenir."
    ],
    "note": "Telaffuza bakarak kendiliğinden yazım üretme; TDK Yazım Kılavuzu ve Güncel Türkçe Sözlük'e bak."
  },
  {
    "id": "capitalization",
    "category": "Büyük harfler ve özel adlar",
    "title": "Kurum, kuruluş, eser ve başlık adları",
    "summary": "Kurum ve kuruluşların tam adlarında kelimeler büyük harfle başlar. Eser adlarında özel ad niteliğindeki kelimelerin yazımı ve bağlaçların küçük yazımı korunur.",
    "examples": [
      "Türk Dil Kurumu",
      "Millî Eğitim Bakanlığı",
      "Suç ve Ceza",
      "Saatleri Ayarlama Enstitüsü"
    ],
    "note": "Eser adını yazarken kaynağın kabul ettiği özgün başlık biçimini esas al."
  },
  {
    "id": "punct",
    "category": "Noktalama işaretleri",
    "title": "Nokta, virgül, noktalı virgül ve iki nokta",
    "summary": "Nokta tamamlanmış cümleyi; virgül eş görevli sözleri ve ara sözleri; noktalı virgül kendi içinde virgül bulunan grupları; iki nokta açıklama veya örnekleri başlatır.",
    "examples": [
      "Bugün çalıştım.",
      "Elma, armut ve üzüm aldım.",
      "Kısa olanlar birinci grupta; uzun olanlar ikinci grupta.",
      "Şunu unutma: düzenli tekrar önemlidir."
    ],
    "note": "Özne ile yüklem arasına yalnızca uzun olduğu için virgül koyulmaz."
  },
  {
    "id": "punct2",
    "category": "Noktalama işaretleri",
    "title": "Soru, ünlem, üç nokta ve tırnak işaretleri",
    "summary": "Soru işareti soru cümlelerinde; ünlem duygu ve seslenmelerde; üç nokta tamamlanmamış anlatımda; tırnak işareti doğrudan alıntı ve özel vurguda kullanılır.",
    "examples": [
      "Nereye gidiyorsun?",
      "Ne güzel bir haber!",
      "Sana söyleyecektim ama…",
      "“Yurtta sulh, cihanda sulh.”"
    ],
    "note": "Soru ekiyle kurulan dolaylı anlatım cümlelerinin sonuna her zaman soru işareti konmaz."
  },
  {
    "id": "dash",
    "category": "Noktalama işaretleri",
    "title": "Kısa çizgi, uzun çizgi, eğik çizgi ve ayraç",
    "summary": "Çizgi türleri, eğik çizgi ve ayraç farklı işlevler taşır. Aralık, konuşma çizgisi, ara söz ve seçenek gösteriminde doğru işaret seçilmelidir.",
    "examples": [
      "Türkçe-Fransızca sözlük",
      "— Nereye gidiyorsun?",
      "2025/2026 eğitim yılı",
      "Açıklama (gerekirse) burada verilir."
    ],
    "note": "Kısa çizgi ile uzun çizgiyi aynı amaçta gelişigüzel kullanma."
  },
  {
    "id": "abbrev",
    "category": "Kısaltmalar",
    "title": "Kısaltmaların yazılışı ve ek alması",
    "summary": "Kurum ve ülke adlarının büyük harfli kısaltmaları genellikle noktasız yazılır. Gelen ekin yazımı kısaltmanın okunuşuna göre belirlenir; yerleşik istisnalar vardır.",
    "examples": [
      "TBMM, TDK, UNESCO",
      "TDK'nin sözlüğü",
      "kg, cm, mm gibi birim simgeleri",
      "T.C. gibi gelenekleşmiş noktalı kısaltmalar"
    ],
    "note": "Bir kısaltmanın noktalı mı noktasız mı olduğu TDK Kısaltmalar Dizini'nden kontrol edilmelidir."
  },
  {
    "id": "symbols",
    "category": "Simgeler ve ölçü birimleri",
    "title": "Simgeler, ölçü birimleri ve yüzde işareti",
    "summary": "Uluslararası ölçü birimi simgeleri standart biçimleriyle yazılır. Sayı ile birim simgesi arasında boşluk bırakılır; simgeye Türkçe çokluk eki getirilmez.",
    "examples": [
      "5 kg, 12 cm, 20 km",
      "%25 (yüzde işareti sayıdan önce)",
      "20 °C (sayı ile derece simgesi arasında boşluk)"
    ],
    "note": "Birim simgelerinin büyük-küçük harfini değiştirme: m metre, km kilometre."
  },
  {
    "id": "hyphenation",
    "category": "Satır sonu ve heceleme",
    "title": "Heceleme ve satır sonunda kelime bölme",
    "summary": "Kelimeler hecelerine göre bölünür. Satır sonunda bölünen kelimenin bölündüğünü göstermek için kısa çizgi kullanılır; tek harf hece tek başına bırakılmaz.",
    "examples": [
      "öğ-ren-ci",
      "ki-tap-lık",
      "Türk-çe"
    ],
    "note": "Birleşik kelimeleri rastgele değil, hece yapısına uygun böl."
  },
  {
    "id": "emphasis",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "Pekiştirmeli sözler bitişik yazılır",
    "summary": "Anlamı güçlendiren pekiştirmeli kelimeler bitişik yazılır. Pekiştirme biçimi kelimenin ses yapısına göre oluşur.",
    "examples": [
      "bembeyaz, masmavi, yemyeşil",
      "sapasağlam, dümdüz, paramparça",
      "çırılçıplak, sırılsıklam"
    ],
    "note": "Pekiştirmeli biçim ile ikileme yapısını karıştırma: masmavi bitişik, mavi mavi ayrı yazılır."
  },
  {
    "id": "dates",
    "category": "Sayıların yazılışı",
    "title": "Tarih, gün, ay ve saat yazımı",
    "summary": "Belirli bir tarihi bildiren ay ve gün adları büyük harfle yazılır. Genel anlamda kullanılan gün ve ay adları küçük harfle başlar.",
    "examples": [
      "29 Ekim 1923",
      "23 Nisan Salı günü",
      "Sınav mayıs ayında yapılacak.",
      "Saat 09.30'da başlayacak."
    ],
    "note": "Rakamla yazılan tarihlere gelen ekler kesme işaretiyle ayrılır: 29 Ekim 1923'te."
  },
  {
    "id": "currency",
    "category": "Sayıların yazılışı",
    "title": "Para, ölçü, yüzde ve kesirler",
    "summary": "Para tutarı ve ölçülerde rakam tercih edilir. Ölçü birimi sayıya bitiştirilmez; yüzde işareti sayıdan önce gelir. Kesirler metin içinde harfle de yazılabilir.",
    "examples": [
      "1.250 lira, 3,5 metre",
      "%40 başarı oranı",
      "bir buçuk saat",
      "1/2 oranında"
    ],
    "note": "Ondalık ve binlik ayırıcıları aynı sayıda karıştırma; kurumun istediği biçimi koru."
  },
  {
    "id": "properdates",
    "category": "Büyük harfler ve özel adlar",
    "title": "Ay, gün, bayram ve tarihî olay adları",
    "summary": "Tarih bildiren gün ve ay adları, bayram adları ve belirli tarihî olay adları büyük harfle başlar. Genel kullanımlarda gün ve ay adları küçük yazılır.",
    "examples": [
      "15 Temmuz Demokrasi ve Millî Birlik Günü",
      "Ramazan Bayramı",
      "pazartesi günü görüşürüz",
      "nisan ayı yağışlı geçti"
    ],
    "note": "Tarih belirtilmeden kullanılan ay ve gün adlarını özel ad gibi büyük harfle başlatma."
  },
  {
    "id": "apostrophe2",
    "category": "Büyük harfler ve özel adlar",
    "title": "Özel adlarda kesme işaretinin kullanılmadığı durumlar",
    "summary": "Özel adlara getirilen yapım ekleri, çokluk ekleri ve bunlardan sonra gelen diğer ekler kesmeyle ayrılmaz. Kurum ve kuruluş adlarının tam yazımına gelen ekler de kesmeyle ayrılmaz.",
    "examples": [
      "Türkçe, Türkçenin, İstanbullu",
      "Türk Dil Kurumuna başvurdu.",
      "Ahmetler, Ankaralı"
    ],
    "note": "Özel adın yalın hâline gelen çekim ekleri ile türemiş kelimeyi ayırt et."
  },
  {
    "id": "period",
    "category": "Noktalama işaretleri",
    "title": "Nokta (.)",
    "summary": "Tamamlanmış cümlelerin sonuna, bazı kısaltmalara ve sıra sayılarını gösteren rakamlardan sonra konur.",
    "examples": [
      "Ders bitti.",
      "Dr., Prof.",
      "5. soru, 2. kat"
    ],
    "note": "Saat ve tarih yazımında noktanın görevini bağlama göre belirle."
  },
  {
    "id": "comma",
    "category": "Noktalama işaretleri",
    "title": "Virgül (,)",
    "summary": "Eş görevli kelime ve kelime gruplarını ayırır; sıralı cümleleri ve ara sözleri belirginleştirir.",
    "examples": [
      "Kalem, silgi, defter aldım.",
      "Evet, seni dinliyorum.",
      "Ankara, Türkiye'nin başkentidir."
    ],
    "note": "Özne ile yüklem arasına yalnızca uzun olduğu için virgül konmaz; ve/veya bağlacından önce gelişigüzel virgül kullanılmaz."
  },
  {
    "id": "semicolon",
    "category": "Noktalama işaretleri",
    "title": "Noktalı virgül (;)",
    "summary": "Kendi içinde virgül bulunan grupları birbirinden ayırır veya anlamca bağlı sıralı cümleleri belirginleştirir.",
    "examples": [
      "Erkekler mavi; kızlar kırmızı forma giydi.",
      "İzmir, Aydın, Muğla; Ankara, Konya, Kayseri."
    ],
    "note": "Virgülden daha güçlü, noktadan daha zayıf bir ayırma işlevi vardır."
  },
  {
    "id": "colon",
    "category": "Noktalama işaretleri",
    "title": "İki nokta (:)",
    "summary": "Açıklama, örnek veya doğrudan alıntıdan önce kullanılır.",
    "examples": [
      "Şunu unutma: düzenli çalış.",
      "Çantamda üç şey var: kitap, kalem, defter.",
      "Öğretmen şöyle dedi: “Tekrar yapın.”"
    ],
    "note": "İki noktadan sonra gelen ifade tam cümleyse büyük harfle başlayabilir."
  },
  {
    "id": "ellipsis",
    "category": "Noktalama işaretleri",
    "title": "Üç nokta (…) ve tırnak işaretleri",
    "summary": "Üç nokta tamamlanmamış veya devamı okuyucuya bırakılmış cümlelerde; tırnak işareti doğrudan alıntı ve özel olarak belirtilen ifadelerde kullanılır.",
    "examples": [
      "Bir gün yine karşılaşırız…",
      "“Hayatta en hakiki mürşit ilimdir.”",
      "Bu söze “özgürlük” adını verdi."
    ],
    "note": "Üç nokta üç adet nokta karakteriyle veya tek üç nokta işaretiyle gösterilir; art arda gereksiz nokta koyma."
  },
  {
    "id": "apostrophe3",
    "category": "Noktalama işaretleri",
    "title": "Kesme işareti (’)",
    "summary": "Özel adlara gelen çekim eklerini ve rakamlarla yazılan sayılara gelen ekleri ayırır. Kurum adlarının tam yazımına gelen eklerde kullanılmaz.",
    "examples": [
      "İstanbul'a, Ece'nin",
      "2026'da, 3'üncü",
      "Türk Dil Kurumuna"
    ],
    "note": "Kesme işaretini bağlaç olan de/da'dan önce veya sonra kullanma."
  },
  {
    "id": "quote",
    "category": "Noktalama işaretleri",
    "title": "Tırnak, tek tırnak ve ayraç işaretleri",
    "summary": "Tırnak doğrudan alıntıyı, tek tırnak alıntı içindeki alıntıyı, yay ayraç ek bilgiyi; köşeli ayraç ise metin içi açıklama ve eklemeleri gösterir.",
    "examples": [
      "“Yarın gelirim.” dedi.",
      "“Şair, ‘Söz gümüşse sükût altındır.’ der.”",
      "Ankara (başkent) İç Anadolu'dadır."
    ],
    "note": "Tırnak içine alınan cümlenin noktalama işaretlerini alıntının bütünlüğüne göre yerleştir."
  },
  {
    "id": "slash",
    "category": "Noktalama işaretleri",
    "title": "Eğik çizgi (/), kısa çizgi (-) ve uzun çizgi (—)",
    "summary": "Eğik çizgi seçenek, tarih ve bazı adreslerde; kısa çizgi satır sonu, heceleme ve aralık belirtmede; uzun çizgi konuşma çizgisi olarak kullanılabilir.",
    "examples": [
      "2025/2026 eğitim yılı",
      "Türkçe-İngilizce sözlük",
      "— Bugün geliyor musun?",
      "Ankara-İzmir yolu"
    ],
    "note": "Tarih, aralık ve konuşma çizgilerinde aynı işareti her amaç için kullanma."
  },
  {
    "id": "abbrev2",
    "category": "Kısaltmalar",
    "title": "Kısaltmaların ekleri",
    "summary": "Büyük harfli kısaltmalara gelen ekler genellikle son harfin okunuşuna göre yazılır. Küçük harfli kısaltmalarda kelimenin okunuşu esas alınır.",
    "examples": [
      "TBMM'nin, TDK'nin",
      "kg'dan, cm'yi",
      "NATO'da"
    ],
    "note": "Kısaltmanın kendisi noktalı veya noktasız olabilir; TDK Kısaltmalar Dizini'nden biçimini kontrol et."
  }
];
const wordCategories = ["Öne çıkanlar", "Tüm 300", "Bitişik / ayrı", "Özel ad / ifade", "Anlam ayrımı"];

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFC");
}

export function SpellingGuide() {
  const [view, setView] = useState<ViewMode>("words");
  const [wordQuery, setWordQuery] = useState("");
  const [wordCategory, setWordCategory] = useState("Öne çıkanlar");
  const [ruleQuery, setRuleQuery] = useState("");
  const [ruleCategory, setRuleCategory] = useState("Tüm kurallar");

  const filteredWords = useMemo(() => {
    const q = normalize(wordQuery.trim());
    return wordEntries.filter((entry) => {
      const categoryMatch =
        wordCategory === "Tüm 300" ||
        (wordCategory === "Öne çıkanlar" && entry.priority) ||
        entry.category === wordCategory;
      return categoryMatch && (!q || normalize(entry.correct).includes(q));
    }).sort((a, b) => normalize(a.correct).localeCompare(normalize(b.correct), "tr"));
  }, [wordQuery, wordCategory]);

  const ruleCategories = useMemo(() => ["Tüm kurallar", ...Array.from(new Set(ruleEntries.map((rule)=>rule.category)))], []);
  const filteredRules = useMemo(() => {
    const q = normalize(ruleQuery.trim());
    return ruleEntries.filter((rule) => {
      const categoryMatch = ruleCategory === "Tüm kurallar" || rule.category === ruleCategory;
      const text = normalize([rule.category,rule.title,rule.summary,rule.note,...rule.examples].join(" "));
      return categoryMatch && (!q || text.includes(q));
    });
  }, [ruleQuery, ruleCategory]);

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 dark:border-violet-900 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/20 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Türkçe yazım merkezi</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">Doğru yazımı bul, kuralı öğren.</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Kaynaklarda yer alan doğru yazımı ara. Yanlış biçim tahmin etmiyoruz; her maddeyi TDK sözlüğünde ayrıca kontrol edebilirsin.</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300">
            <BookOpen className="h-6 w-6" />
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Doğru yazım arşivi</p>
            <p className="mt-1 text-3xl font-black text-violet-700 dark:text-violet-300">{wordEntries.length}</p>
            <p className="text-xs text-slate-500">Kaynaklarda listelenen doğru yazımlar</p>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Kural başlıkları</p>
            <p className="mt-1 text-3xl font-black text-violet-700 dark:text-violet-300">{ruleEntries.length}</p>
            <p className="text-xs text-slate-500">TDK'nin sıkça karıştırılan sözler listesi dâhil</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-slate-100 p-1.5 dark:border-slate-800 dark:bg-slate-950" role="tablist" aria-label="Yazım merkezi bölümleri">
        <button type="button" role="tab" aria-selected={view === "words"} onClick={() => setView("words")} className={view === "words" ? "flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-3 text-sm font-extrabold text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300" : "flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold text-slate-500"}>
          <BookText className="h-4 w-4" /> Kelimelerin doğru yazımı
        </button>
        <button type="button" role="tab" aria-selected={view === "rules"} onClick={() => setView("rules")} className={view === "rules" ? "flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-3 text-sm font-extrabold text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300" : "flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold text-slate-500"}>
          <ListChecks className="h-4 w-4" /> Yazım kuralları
        </button>
      </div>

      {view === "words" ? (
        <section className="space-y-4" aria-label="Kelimelerin doğru yazımı">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
            <label htmlFor="spelling-word-search" className="mb-2 block text-sm font-bold text-slate-800 dark:text-slate-100">Bir kelime veya ifade ara</label>
            <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
              <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
              <input id="spelling-word-search" value={wordQuery} onChange={(e)=>setWordQuery(e.target.value)} placeholder="Örn. antrenman, her şey, art arda..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" />
              {wordQuery && <button type="button" onClick={()=>setWordQuery("")} className="rounded-lg px-2 py-1 text-xs font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300">Temizle</button>}
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Kelime filtresi">
              {wordCategories.map((item)=><button key={item} type="button" onClick={()=>setWordCategory(item)} aria-pressed={wordCategory===item} className={wordCategory===item ? "rounded-full bg-violet-600 px-3.5 py-2 text-xs font-bold text-white" : "rounded-full border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}>{item}</button>)}
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">
              <strong className="text-slate-900 dark:text-white">{filteredWords.length}</strong> / 300 madde gösteriliyor.
              “Öne çıkanlar”, iki ayrı eğitim listesinin ikisinde de bulunan maddelerdir.
            </p>
          </div>

          {filteredWords.length ? (
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {filteredWords.map((entry)=>(
                <article key={entry.correct} className="flex min-h-24 flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-base font-extrabold tracking-tight text-slate-950 dark:text-white">{entry.correct}</h3>
                    {entry.priority && <span className="rounded-full bg-violet-50 px-2 py-1 text-[10px] font-bold text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">İki listede ortak</span>}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{entry.category}</span>
                    <a href={`https://sozluk.gov.tr/?aranan=${encodeURIComponent(entry.correct)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 hover:underline dark:text-violet-300">TDK'de ara <ExternalLink className="h-3 w-3" /></a>
                  </div>
                  <p className="border-t border-slate-100 pt-2 text-[10px] leading-4 text-slate-400 dark:border-slate-800 dark:text-slate-500">Kaynak: {entry.sources.join(" · ")}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
              <p>Bu ifade 300 maddelik listede bulunamadı.</p>
              <a className="mt-2 inline-flex items-center gap-1 font-bold text-violet-700 hover:underline dark:text-violet-300" href={`https://sozluk.gov.tr/?aranan=${encodeURIComponent(wordQuery)}`} target="_blank" rel="noreferrer">TDK Güncel Türkçe Sözlük'te ara <ExternalLink className="h-3 w-3" /></a>
            </div>
          )}
        </section>
      ) : (
        <section className="space-y-4" aria-label="Yazım kuralları">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
            <label htmlFor="spelling-rule-search" className="mb-2 block text-xs font-black uppercase tracking-[.14em] text-slate-500">Kural ara</label>
            <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
              <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
              <input id="spelling-rule-search" value={ruleQuery} onChange={(e)=>setRuleQuery(e.target.value)} placeholder="Örn. bağlaç olan de, büyük harf, sayı, virgül..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" />
              {ruleQuery && <button type="button" onClick={()=>setRuleQuery("")} className="rounded-lg px-2 py-1 text-xs font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300">Temizle</button>}
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Kural kategorisi">
              {ruleCategories.map((item)=><button key={item} type="button" onClick={()=>setRuleCategory(item)} aria-pressed={ruleCategory===item} className={ruleCategory===item ? "rounded-full bg-violet-600 px-3.5 py-2 text-xs font-bold text-white" : "rounded-full border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}>{item}</button>)}
            </div>
            <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800"><strong className="text-slate-900 dark:text-white">{filteredRules.length}</strong> / {ruleEntries.length} kural başlığı</p>
          </div>
          {filteredRules.map((rule)=>(
            <article key={rule.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-[11px] font-bold uppercase tracking-[.12em] text-violet-700 dark:text-violet-300">{rule.category}</p>
              <h3 className="mt-2 text-lg font-extrabold text-slate-950 dark:text-white">{rule.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">{rule.summary}</p>
              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Örnekler</p>
                <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-700 dark:text-slate-300">{rule.examples.map((example,i)=><li key={i} className="flex gap-2"><span className="font-bold text-violet-600">•</span><span>{example}</span></li>)}</ul>
              </div>
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100"><strong>Dikkat:</strong> {rule.note}</p>
            </article>
          ))}
          {!filteredRules.length && <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">Bu aramayla eşleşen kural bulunamadı.</div>}
        </section>
      )}

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white"><Sparkles className="h-4 w-4 text-violet-600" /> Resmî kaynaklar</div>
        <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">300 maddelik liste; MEB 2026 Türkçe MEBİ konu özetindeki yazımı karıştırılan sözcükler, MEB okul sitesinde yayımlanan 2020 tarihli eğitim derlemesi ve TDK'nin Sıkça Karıştırılan Sözler kaynağından derlenmiştir. Yanlış yazım alternatifi gösterilmez. Bu liste, ÖSYM'nin yayımladığı istatistiksel bir kelime sıralaması değildir.</p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold">
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://yazim.tdk.gov.tr/content" target="_blank" rel="noreferrer">TDK 2026 Yazım Kılavuzu <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/tdk/uygulamalar/sikca-karistirilan-sozler/" target="_blank" rel="noreferrer">TDK Sıkça Karıştırılan Sözler <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://ataturk80.meb.k12.tr/meb_iys_dosyalar/80/01/745861/dosyalar/2026_05/6a0311b529337831376641_T%C3%9CRK%C3%87E_MEB%C4%B0_KONU_%C3%96ZETLER%C4%B0.pdf" target="_blank" rel="noreferrer">MEB 2026 Türkçe MEBİ listesi <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://hacihuriyetincortaokulu.meb.k12.tr/meb_iys_dosyalar/16/16/715492/dosyalar/2020_04/10172832_yazimi-karistirilan-sozcukler.pdf" target="_blank" rel="noreferrer">2020 eğitim derlemesi <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://sozluk.gov.tr/" target="_blank" rel="noreferrer">TDK Güncel Türkçe Sözlük <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-da-denin-yazilisi/" target="_blank" rel="noreferrer">Bağlaç olan de/da <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-kinin-yazilisi/" target="_blank" rel="noreferrer">Bağlaç olan ki <ExternalLink className="h-3 w-3" /></a>
        </div>
      </section>
    </div>
  );
}
