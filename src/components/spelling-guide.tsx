"use client";

import { useMemo, useState } from "react";
import { Search, BookOpen, Sparkles, ExternalLink, BookText, ListChecks, ChevronDown } from "lucide-react";

type WordEntry = {
  correct: string;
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
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "absürt",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "acente",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "aciz",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "âciz",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "açgözlü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "açık hava",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "açık oturum",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "açık sözlü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "açıkgöz",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "açıortay",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ada çayı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "adamakıllı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "adına",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "aerobik",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "aferin",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "affedersiniz",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "affetmek",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "aforoz",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ağaçkakan",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ağır aksak",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "ağırbaşlı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ağız birliği",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ağız dolusu",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ağustos böceği",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "aidat",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "akaryakıt",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "aklı sıra",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "aklıselim",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "akort etmek",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "aksesuar",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "akşamüstü",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "akupunktur",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "alabalık",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "alaca karanlık",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "albeni",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "alçak basınç",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "alçak gönüllü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "alelacele",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "alem",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "âlem",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "alın yazısı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "alışveriş",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "Ali amca",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "alt alta",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "alt yazı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "altmış",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "altüst olmak",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "alüminyum",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ambar",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ana düşünce",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ana yol",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "anaokulu",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "anayasa",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "anekdot",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ankastre",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "anneanne",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Antep fıstığı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "antlaşma",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "antrenman",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "antrenör",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "apaçık",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "apandisit",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "apartman",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "aperatif",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ara sıra",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ara söz",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "arabesk",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "arkeolog",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "art arda",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "art niyet",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "asfalt",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "aslan",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "aşçıbaşı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "atardamar",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ateş böceği",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ateşkes",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ayaküstü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ayırt etmek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Ayşegül Hanım",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Azerbaycan",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "babayiğit",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "bağ bozumu",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "bakımevi",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "barışsever",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "basmakalıp",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "baş başa",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "baş tacı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "başçavuş",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "başhekim",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "başıbozuk",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "başöğretmen",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "başsağlığı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "baştan başa",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "başvurmak",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "başyapıt",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "bazen",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "benmerkezcilik",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "beraat",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "berat",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "beyefendi",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "beyzbol",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "bijuteri",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "bilinçaltı",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "binbir",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "bir an",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "bir şey",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "bir takım",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "biraz",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "birbiri",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "birçok",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "birdenbire",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "bire bir",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "birkaç",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "birtakım",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "bisküvi",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "bitirivermek",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "biyografi",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "bordro",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "boşboğaz",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "bozayı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "broşür",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "brüt",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "bugün",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "bülbülyuvası",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "büyükbaba",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "büyükelçi",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "cambaz",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "camekân",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "can yoldaşı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "canıgönülden",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "cansiparane",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "cephane",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ceviz",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "cırcır",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "cüzzam",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çağ dışı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "çalı kuşu",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "Çanakkale Boğazı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çekçek",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "çember",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çepeçevre",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "çevrim içi",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "çıkagelmek",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "çıt kırıldım",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "çiğ",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çikolata",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çiy",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "çöpçatan",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "dağ başı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "dağ evi",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "darağacı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "darmaduman",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "defetmek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "değnek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "dekorasyon",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "deli dolu",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "demek ki",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "deniz feneri",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "depremzede",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "dershane",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "dev aynası",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "deve dikeni",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "dışa dönük",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "dikkafalı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "dil bilimi",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "dinozor",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "distribütör",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "diş eti",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "dizüstü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "Doğu Anadolu",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "doğumevi",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Doktor Mehmet Bey",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "doküman",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "dövmek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ebeveyn",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "eczane",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "egzoz",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "ek eylem",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "el birliği",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "el ele",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "el yazısı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "eli kulağında",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "emretmek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "enstantane",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "enstitü",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "entelektüel",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "erozyon",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "espri",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "eş anlamlı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "eşofman",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "etüt",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ezkaza",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "fantastik",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "fark etmek",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "fasulye",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "fermuar",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "filtre",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "fizikötesi",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "floresan",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "flüt",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "fritöz",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "gardırop",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "gayrimenkul",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "gecekondu",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "gelişigüzel",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "gerçeküstü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "giderayak",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "gitgide",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "gökyüzü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "göz önü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "gözaltı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "gözyaşı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "grev",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "grup",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "güler yüz",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "günaydın",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "günbegün",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "güneydoğu",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "güngörmüş",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "güpegündüz",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "güvenoyu",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hafriyat",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "hafta içi",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "hafta sonu",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "hak etmek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "halüsinasyon",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ham madde",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "hamdolsun",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "Hanefilik",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "hanımefendi",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hapşırmak",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hastane",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hava yolu",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "hayrola",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "hemşehri",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "her bir",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "her biri",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "her gün",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "her ne kadar",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "her şey",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "her yer",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "herhâlde",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "herhangi bir",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "herkes",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "heykeltıraş",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "hiç kimse",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "hiçbir",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "hiçbir şey",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "hijyen",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "hizmetkâr",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "hoparlör",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "hoşgörü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hoşsohbet",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Hristiyan",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "hukukun",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "huzurevi",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "hülya",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ıstırap",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ızdırap",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "iç içe",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "içe kapanık",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "içgüdü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "için",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "içten içe",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ikametgâh",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ikide bir",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ilk yardım",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ilkokul",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ilköğretim",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "illüzyon",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "inisiyatif",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "insanoğlu",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "insülin",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "iskonto",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ispat",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "iş adamı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "iş yeri",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "iz düşüm",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "jeneratör",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kabakulak",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "kabil",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "kabîl",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "kalemtıraş",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "kalemtraş",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "kalorifer",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kampüs",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kamuflaj",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kanepe",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kangren",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kanun",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "kânun",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "kapitülasyon",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kar topu",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kara yolu",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "karakter",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "karasinek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "karmakarışık",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "karnabahar",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "katalitik",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "katsayı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "kavanoz",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kaybolmak",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "kayısı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kıkırdak",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kılavuz",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "kıraathane",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "kırkikindi",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "kibrit",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "kirpik",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "kitabevi",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "kolesterol",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "kolonya",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "komiser",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "konargöçer",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "kontör",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kontrplak",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "konuksever",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Konya Ovası",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kooperatif",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "köpek balığı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "kral",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kravat",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "kriko",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "kupür",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "kurdele",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kuru yemiş",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kuşburnu",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "Kuzey Avrupa",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "kuzeybatı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "laboratuvar",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "lakırtı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "lam",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "lâm",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "laubali",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "maalesef",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "mademki",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "mahsur",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "mahzur",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "makine",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "matbaa",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "materyal",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "maydanoz",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "menemen",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "menfaat",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "menü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "mesai",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "metot",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "meyve",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "mirasyedi",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "misafirperver",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "monolog",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "muhabere",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "muharebe",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "Musevilik",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "muzdarip",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "müracaat",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "müsevvede",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "müteakip",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "mütehassıs",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "mütehassis",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "not etmek",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "nükleer",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "okaliptus",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "okuryazar",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "olağanüstü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "oldubitti",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "oratoryo",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "orijinal",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "orta oyunu",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "ortaöğretim",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "otuz beş",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "oysaki",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "öğe",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "öğleyin",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ön yargı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "öngörmek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "önsezi",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "öteden beri",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "övmek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "öz eleştiri",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "öz yaşam öyküsü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "özveri",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "pantolon",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "paragöz",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "paragraf",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "parantez",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "pardösü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "pastane",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "pek çok",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "perakende",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "perhiz",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "peş peşe",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "peşi sıra",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "peyzaj",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "pijama",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "plaj",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "platform",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "poğaça",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "polisevi",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "potansiyel",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "profesör",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "program",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "propaganda",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "Protestanlık",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "psikoloji",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "psikolojik",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "rast gelmek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "rastgele",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "rastlamak",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "reddetmek",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "referandum",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "restoran",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "rüzgârgülü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "sabretmek",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "saçma sapan",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "salep",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "sanatsever",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "sandviç",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "sapsarı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "sarımsak",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "senli benli",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "sezaryen",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "sıra dışı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "sırılsıklam",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "sivrisinek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "slayt",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "sömestir",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "söz gelimi",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "stajyer",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "stres",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "suçiçeği",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "suçüstü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "sus pus",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "süregelmek",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "sürpriz",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "şampuan",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "şefkat",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "şoför",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "şuuraltı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "tabii ki",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "tahterevalli",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "takdir",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "tavşankanı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "tazyik",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "tekdüze",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "tembih",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "terk etmek",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "ters yüz",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "tespih",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "tıraş",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "tişört",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "travma",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "tutkal",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "Tuz Gölü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "tümevarım",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Türkçenin",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "Türkiye’nin batısı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "uluslararası",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "unvan",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ustabaşı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "üniforma",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "üslup",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "üstünkörü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "vadetmek",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "vakıa",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "vâkıâ",
    "sources": [
      "TDK – Sıkça Karıştırılan Sözler"
    ],
    "priority": false
  },
  {
    "correct": "varsayım",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "vatansever",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "vazgeçmek",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "vejetaryen",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "veya",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "viyadük",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "vurdumduymaz",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "ya da",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yadsımak",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "yalıçapkını",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yalnız",
    "sources": [
      "MEB 2026",
      "Eğitim derlemesi 2020"
    ],
    "priority": true
  },
  {
    "correct": "yanlış",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yapboz",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yapım eki",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "yarımada",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "yaşam öyküsü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "yemekhane",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "yepyeni",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "yer altı",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yerküre",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "yeryüzü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "yıl dönümü",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "yılbaşı",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "yumuşak",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yurt içi",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "yükseköğrenim",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "yüz yüze",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "yüzüstü",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "yüzyıl",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
    ],
    "priority": false
  },
  {
    "correct": "zannetmek",
    "sources": [
      "MEB 2026"
    ],
    "priority": false
  },
  {
    "correct": "zarafet",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "zatürre",
    "sources": [
      "Eğitim derlemesi 2020"
    ],
    "priority": false
  },
  {
    "correct": "zeytinyağı",
    "sources": [
      "MEB okul sitesinde yayımlanan 2017 yazımı karıştırılan sözcükler derlemesi"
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
const alphabetOrder = ["0-9", ..."ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ"];

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFC");
}
function letterOf(value: string) {
  const first = normalize(value)[0] ?? "";
  const letter = first.replace("â", "a").replace("î", "i").replace("û", "u");
  return /[0-9]/.test(letter) ? "0-9" : letter.toLocaleUpperCase("tr-TR");
}

export function SpellingGuide() {
  const [view, setView] = useState<ViewMode>("words");
  const [wordQuery, setWordQuery] = useState("");
  const [selectedLetter, setSelectedLetter] = useState("A");
  const [visibleCount, setVisibleCount] = useState(24);
  const [ruleQuery, setRuleQuery] = useState("");
  const [ruleCategory, setRuleCategory] = useState("Tüm kurallar");

  const availableLetters = useMemo(
    () => alphabetOrder.filter((letter) => wordEntries.some((entry) => letterOf(entry.correct) === letter)),
    []
  );
  const letterCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of wordEntries) {
      const letter = letterOf(entry.correct);
      counts.set(letter, (counts.get(letter) ?? 0) + 1);
    }
    return counts;
  }, []);
  const filteredWords = useMemo(() => {
    const q = normalize(wordQuery.trim());
    return wordEntries
      .filter((entry) => q
        ? normalize(entry.correct).includes(q)
        : letterOf(entry.correct) === selectedLetter
      )
      .sort((a, b) => normalize(a.correct).localeCompare(normalize(b.correct), "tr"));
  }, [wordQuery, selectedLetter]);
  const visibleWords = filteredWords.slice(0, visibleCount);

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
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Harf dizininden yalnızca istediğin harfi aç. Arama alanı 500 maddenin tamamında arar.</p>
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
            <label htmlFor="spelling-word-search" className="mb-2 block text-sm font-bold text-slate-800 dark:text-slate-100">Kelime ara</label>
            <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
              <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
              <input
                id="spelling-word-search"
                value={wordQuery}
                onChange={(e)=>{setWordQuery(e.target.value);setVisibleCount(24);}}
                placeholder="Örn. antrenman, hiçbir, laboratuvar..."
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              {wordQuery && <button type="button" onClick={()=>{setWordQuery("");setVisibleCount(24);}} className="rounded-lg px-2 py-1 text-xs font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300">Temizle</button>}
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Harf dizini</p>
                <p className="text-xs text-slate-500">Bir harf seç</p>
              </div>
              <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-10 md:grid-cols-12" role="group" aria-label="Alfabetik harf dizini">
                {availableLetters.map((letter)=>(
                  <button
                    key={letter}
                    type="button"
                    onClick={()=>{setSelectedLetter(letter);setWordQuery("");setVisibleCount(24);}}
                    aria-pressed={!wordQuery && selectedLetter===letter}
                    className={!wordQuery && selectedLetter===letter
                      ? "flex min-h-12 flex-col items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm"
                      : "flex min-h-12 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"}
                  >
                    <span className="text-sm font-extrabold">{letter}</span>
                    <span className="text-[10px] opacity-75">{letterCounts.get(letter)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <div>
                <h3 className="font-extrabold text-slate-950 dark:text-white">{wordQuery ? "Arama sonuçları" : `${selectedLetter} harfi`}</h3>
                <p className="text-xs text-slate-500">{filteredWords.length} madde · Bu bölüm tek harfi gösterir</p>
              </div>
              <span className="text-xs font-semibold text-slate-500">{Math.min(visibleCount,filteredWords.length)} / {filteredWords.length}</span>
            </div>

            {filteredWords.length ? (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {visibleWords.map((entry)=>(
                  <li key={entry.correct} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <p className="break-words text-sm font-bold text-slate-900 dark:text-slate-100">{entry.correct}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        {entry.priority && <span className="rounded bg-violet-50 px-1.5 py-0.5 text-[10px] font-bold text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">Ortak listelerde</span>}
                        <span className="text-[10px] text-slate-400">{entry.sources.join(" · ")}</span>
                      </div>
                    </div>
                    <a
                      href={`https://sozluk.gov.tr/?aranan=${encodeURIComponent(entry.correct)}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`TDK sözlükte ${entry.correct} ara`}
                      className="shrink-0 rounded-lg border border-slate-200 px-2.5 py-2 text-[11px] font-bold text-violet-700 hover:border-violet-300 dark:border-slate-700 dark:text-violet-300"
                    >TDK'de ara</a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-8 text-center text-sm text-slate-500">
                <p>Bu aramayla eşleşen madde bulunamadı.</p>
                <a className="mt-2 inline-flex items-center gap-1 font-bold text-violet-700 hover:underline dark:text-violet-300" href={`https://sozluk.gov.tr/?aranan=${encodeURIComponent(wordQuery)}`} target="_blank" rel="noreferrer">TDK Güncel Türkçe Sözlük'te ara <ExternalLink className="h-3 w-3" /></a>
              </div>
            )}

            {visibleCount < filteredWords.length && (
              <div className="border-t border-slate-100 p-3 text-center dark:border-slate-800">
                <button type="button" onClick={()=>setVisibleCount((count)=>count+24)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-violet-700 hover:border-violet-300 dark:border-slate-700 dark:text-violet-300">
                  Daha fazla göster <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </section>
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
        <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">500 madde; MEB 2026 Türkçe MEBİ konu özeti, MEB okul sitelerinde yayımlanan 2020 ve 2017 tarihli yazımı karıştırılan sözcükler derlemeleri ve TDK'nin Sıkça Karıştırılan Sözler sayfasından tekilleştirilerek derlenmiştir. Yanlış yazım alternatifi gösterilmez. Bu liste, ÖSYM'nin yayımladığı istatistiksel bir kelime sıralaması değildir. Resmî bir sıklık sıralaması bulunmadığı için maddeler eğitim kaynaklarında yazımı karıştırılan olarak sunulan listelerden seçilmiştir.</p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold">
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://yazim.tdk.gov.tr/content" target="_blank" rel="noreferrer">TDK 2026 Yazım Kılavuzu <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/tdk/uygulamalar/sikca-karistirilan-sozler/" target="_blank" rel="noreferrer">TDK Sıkça Karıştırılan Sözler <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://ataturk80.meb.k12.tr/meb_iys_dosyalar/80/01/745861/dosyalar/2026_05/6a0311b529337831376641_T%C3%9CRK%C3%87E_MEB%C4%B0_KONU_%C3%96ZETLER%C4%B0.pdf" target="_blank" rel="noreferrer">MEB 2026 Türkçe MEBİ listesi <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://hacihuriyetincortaokulu.meb.k12.tr/meb_iys_dosyalar/16/16/715492/dosyalar/2020_04/10172832_yazimi-karistirilan-sozcukler.pdf" target="_blank" rel="noreferrer">2020 eğitim derlemesi <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://gordesfatihoo.meb.k12.tr/meb_iys_dosyalar/45/07/725216/dosyalar/2017_12/13143713_YazYmY_KarYYtYrYlan_SYzcYkler_Tablosu.pdf" target="_blank" rel="noreferrer">2017 alfabetik derleme <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://sozluk.gov.tr/" target="_blank" rel="noreferrer">TDK Güncel Türkçe Sözlük <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-da-denin-yazilisi/" target="_blank" rel="noreferrer">Bağlaç olan de/da <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-kinin-yazilisi/" target="_blank" rel="noreferrer">Bağlaç olan ki <ExternalLink className="h-3 w-3" /></a>
        </div>
      </section>
    </div>
  );
}
