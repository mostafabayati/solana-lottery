"use client";
import { useState } from "react";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { HiGlobeAlt, HiChevronDown } from "react-icons/hi";

export default function LanguageSelector() {
  const [selectedLang, setSelectedLang] = useState("English");
  const languages = ["English", "Espanol", "日本語", "中文"];

  return (
    <Menu as="div" className="relative inline-block text-left">
      <MenuButton
        className="h-12 px-4 flex items-center gap-2
          text-white cursor-pointer border-none outline-none ring-0"
      >
        <HiGlobeAlt className="w-5 h-5" />
        <span>{selectedLang}</span>
        <HiChevronDown className="w-4 h-4 transform transition duration-200" />
      </MenuButton>

      <MenuItems
        className="absolute right-0 mt-2 w-48 bg-gradient-to-br
        from-green-600 to-gray-900 rounded-md shadow-lg py-2 z-50
          border-none outline-none ring-0"
      >
        {languages.map((lang) => (
          <MenuItem
            key={lang}
            as="button"
            onClick={() => setSelectedLang(lang)}
            className="w-full px-4 py-3 flex items-center gap-2
              text-white transition-colors cursor-pointer
              ui-active:bg-emerald-700 hover:bg-emerald-700
              focus:bg-emerald-700 focus:outline-none focus:ring-0 \
              focus:shadow-none text-left"
          >
            {lang}
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
