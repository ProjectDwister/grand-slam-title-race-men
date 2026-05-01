import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";

const tournaments = ["Australian Open", "French Open", "Wimbledon", "US Open"];

const eventWinners = [
  { year: 1968, tournament: "Australian Open", winner: "Bill Bowrey" },
  { year: 1968, tournament: "French Open", winner: "Ken Rosewall" },
  { year: 1968, tournament: "Wimbledon", winner: "Rod Laver" },
  { year: 1968, tournament: "US Open", winner: "Arthur Ashe" },
  { year: 1969, tournament: "Australian Open", winner: "Rod Laver" },
  { year: 1969, tournament: "French Open", winner: "Rod Laver" },
  { year: 1969, tournament: "Wimbledon", winner: "Rod Laver" },
  { year: 1969, tournament: "US Open", winner: "Rod Laver" },
  { year: 1970, tournament: "Australian Open", winner: "Arthur Ashe" },
  { year: 1970, tournament: "French Open", winner: "Jan Kodeš" },
  { year: 1970, tournament: "Wimbledon", winner: "John Newcombe" },
  { year: 1970, tournament: "US Open", winner: "Ken Rosewall" },
  { year: 1971, tournament: "Australian Open", winner: "Ken Rosewall" },
  { year: 1971, tournament: "French Open", winner: "Jan Kodeš" },
  { year: 1971, tournament: "Wimbledon", winner: "John Newcombe" },
  { year: 1971, tournament: "US Open", winner: "Stan Smith" },
  { year: 1972, tournament: "Australian Open", winner: "Ken Rosewall" },
  { year: 1972, tournament: "French Open", winner: "Andrés Gimeno" },
  { year: 1972, tournament: "Wimbledon", winner: "Stan Smith" },
  { year: 1972, tournament: "US Open", winner: "Ilie Năstase" },
  { year: 1973, tournament: "Australian Open", winner: "John Newcombe" },
  { year: 1973, tournament: "French Open", winner: "Ilie Năstase" },
  { year: 1973, tournament: "Wimbledon", winner: "Jan Kodeš" },
  { year: 1973, tournament: "US Open", winner: "John Newcombe" },
  { year: 1974, tournament: "Australian Open", winner: "Jimmy Connors" },
  { year: 1974, tournament: "French Open", winner: "Björn Borg" },
  { year: 1974, tournament: "Wimbledon", winner: "Jimmy Connors" },
  { year: 1974, tournament: "US Open", winner: "Jimmy Connors" },
  { year: 1975, tournament: "Australian Open", winner: "John Newcombe" },
  { year: 1975, tournament: "French Open", winner: "Björn Borg" },
  { year: 1975, tournament: "Wimbledon", winner: "Arthur Ashe" },
  { year: 1975, tournament: "US Open", winner: "Manuel Orantes" },
  { year: 1976, tournament: "Australian Open", winner: "Mark Edmondson" },
  { year: 1976, tournament: "French Open", winner: "Adriano Panatta" },
  { year: 1976, tournament: "Wimbledon", winner: "Björn Borg" },
  { year: 1976, tournament: "US Open", winner: "Jimmy Connors" },
  { year: 1977, tournament: "Australian Open", winner: "Roscoe Tanner" },
  { year: 1977, tournament: "Australian Open", winner: "Vitas Gerulaitis" },
  { year: 1977, tournament: "French Open", winner: "Guillermo Vilas" },
  { year: 1977, tournament: "Wimbledon", winner: "Björn Borg" },
  { year: 1977, tournament: "US Open", winner: "Guillermo Vilas" },
  { year: 1978, tournament: "Australian Open", winner: "Guillermo Vilas" },
  { year: 1978, tournament: "French Open", winner: "Björn Borg" },
  { year: 1978, tournament: "Wimbledon", winner: "Björn Borg" },
  { year: 1978, tournament: "US Open", winner: "Jimmy Connors" },
  { year: 1979, tournament: "Australian Open", winner: "Guillermo Vilas" },
  { year: 1979, tournament: "French Open", winner: "Björn Borg" },
  { year: 1979, tournament: "Wimbledon", winner: "Björn Borg" },
  { year: 1979, tournament: "US Open", winner: "John McEnroe" },
  { year: 1980, tournament: "Australian Open", winner: "Brian Teacher" },
  { year: 1980, tournament: "French Open", winner: "Björn Borg" },
  { year: 1980, tournament: "Wimbledon", winner: "Björn Borg" },
  { year: 1980, tournament: "US Open", winner: "John McEnroe" },
  { year: 1981, tournament: "Australian Open", winner: "Johan Kriek" },
  { year: 1981, tournament: "French Open", winner: "Björn Borg" },
  { year: 1981, tournament: "Wimbledon", winner: "John McEnroe" },
  { year: 1981, tournament: "US Open", winner: "John McEnroe" },
  { year: 1982, tournament: "Australian Open", winner: "Johan Kriek" },
  { year: 1982, tournament: "French Open", winner: "Mats Wilander" },
  { year: 1982, tournament: "Wimbledon", winner: "Jimmy Connors" },
  { year: 1982, tournament: "US Open", winner: "Jimmy Connors" },
  { year: 1983, tournament: "Australian Open", winner: "Mats Wilander" },
  { year: 1983, tournament: "French Open", winner: "Yannick Noah" },
  { year: 1983, tournament: "Wimbledon", winner: "John McEnroe" },
  { year: 1983, tournament: "US Open", winner: "Jimmy Connors" },
  { year: 1984, tournament: "Australian Open", winner: "Mats Wilander" },
  { year: 1984, tournament: "French Open", winner: "Ivan Lendl" },
  { year: 1984, tournament: "Wimbledon", winner: "John McEnroe" },
  { year: 1984, tournament: "US Open", winner: "John McEnroe" },
  { year: 1985, tournament: "Australian Open", winner: "Stefan Edberg" },
  { year: 1985, tournament: "French Open", winner: "Mats Wilander" },
  { year: 1985, tournament: "Wimbledon", winner: "Boris Becker" },
  { year: 1985, tournament: "US Open", winner: "Ivan Lendl" },
  { year: 1986, tournament: "French Open", winner: "Ivan Lendl" },
  { year: 1986, tournament: "Wimbledon", winner: "Boris Becker" },
  { year: 1986, tournament: "US Open", winner: "Ivan Lendl" },
  { year: 1987, tournament: "Australian Open", winner: "Stefan Edberg" },
  { year: 1987, tournament: "French Open", winner: "Ivan Lendl" },
  { year: 1987, tournament: "Wimbledon", winner: "Pat Cash" },
  { year: 1987, tournament: "US Open", winner: "Ivan Lendl" },
  { year: 1988, tournament: "Australian Open", winner: "Mats Wilander" },
  { year: 1988, tournament: "French Open", winner: "Mats Wilander" },
  { year: 1988, tournament: "Wimbledon", winner: "Stefan Edberg" },
  { year: 1988, tournament: "US Open", winner: "Mats Wilander" },
  { year: 1989, tournament: "Australian Open", winner: "Ivan Lendl" },
  { year: 1989, tournament: "French Open", winner: "Michael Chang" },
  { year: 1989, tournament: "Wimbledon", winner: "Boris Becker" },
  { year: 1989, tournament: "US Open", winner: "Boris Becker" },
  { year: 1990, tournament: "Australian Open", winner: "Ivan Lendl" },
  { year: 1990, tournament: "French Open", winner: "Andrés Gómez" },
  { year: 1990, tournament: "Wimbledon", winner: "Stefan Edberg" },
  { year: 1990, tournament: "US Open", winner: "Pete Sampras" },
  { year: 1991, tournament: "Australian Open", winner: "Boris Becker" },
  { year: 1991, tournament: "French Open", winner: "Jim Courier" },
  { year: 1991, tournament: "Wimbledon", winner: "Michael Stich" },
  { year: 1991, tournament: "US Open", winner: "Stefan Edberg" },
  { year: 1992, tournament: "Australian Open", winner: "Jim Courier" },
  { year: 1992, tournament: "French Open", winner: "Jim Courier" },
  { year: 1992, tournament: "Wimbledon", winner: "Andre Agassi" },
  { year: 1992, tournament: "US Open", winner: "Stefan Edberg" },
  { year: 1993, tournament: "Australian Open", winner: "Jim Courier" },
  { year: 1993, tournament: "French Open", winner: "Sergi Bruguera" },
  { year: 1993, tournament: "Wimbledon", winner: "Pete Sampras" },
  { year: 1993, tournament: "US Open", winner: "Pete Sampras" },
  { year: 1994, tournament: "Australian Open", winner: "Pete Sampras" },
  { year: 1994, tournament: "French Open", winner: "Sergi Bruguera" },
  { year: 1994, tournament: "Wimbledon", winner: "Pete Sampras" },
  { year: 1994, tournament: "US Open", winner: "Andre Agassi" },
  { year: 1995, tournament: "Australian Open", winner: "Andre Agassi" },
  { year: 1995, tournament: "French Open", winner: "Thomas Muster" },
  { year: 1995, tournament: "Wimbledon", winner: "Pete Sampras" },
  { year: 1995, tournament: "US Open", winner: "Pete Sampras" },
  { year: 1996, tournament: "Australian Open", winner: "Boris Becker" },
  { year: 1996, tournament: "French Open", winner: "Yevgeny Kafelnikov" },
  { year: 1996, tournament: "Wimbledon", winner: "Richard Krajicek" },
  { year: 1996, tournament: "US Open", winner: "Pete Sampras" },
  { year: 1997, tournament: "Australian Open", winner: "Pete Sampras" },
  { year: 1997, tournament: "French Open", winner: "Gustavo Kuerten" },
  { year: 1997, tournament: "Wimbledon", winner: "Pete Sampras" },
  { year: 1997, tournament: "US Open", winner: "Patrick Rafter" },
  { year: 1998, tournament: "Australian Open", winner: "Petr Korda" },
  { year: 1998, tournament: "French Open", winner: "Carlos Moyá" },
  { year: 1998, tournament: "Wimbledon", winner: "Pete Sampras" },
  { year: 1998, tournament: "US Open", winner: "Patrick Rafter" },
  { year: 1999, tournament: "Australian Open", winner: "Yevgeny Kafelnikov" },
  { year: 1999, tournament: "French Open", winner: "Andre Agassi" },
  { year: 1999, tournament: "Wimbledon", winner: "Pete Sampras" },
  { year: 1999, tournament: "US Open", winner: "Andre Agassi" },
  { year: 2000, tournament: "Australian Open", winner: "Andre Agassi" },
  { year: 2000, tournament: "French Open", winner: "Gustavo Kuerten" },
  { year: 2000, tournament: "Wimbledon", winner: "Pete Sampras" },
  { year: 2000, tournament: "US Open", winner: "Marat Safin" },
  { year: 2001, tournament: "Australian Open", winner: "Andre Agassi" },
  { year: 2001, tournament: "French Open", winner: "Gustavo Kuerten" },
  { year: 2001, tournament: "Wimbledon", winner: "Goran Ivanišević" },
  { year: 2001, tournament: "US Open", winner: "Lleyton Hewitt" },
  { year: 2002, tournament: "Australian Open", winner: "Thomas Johansson" },
  { year: 2002, tournament: "French Open", winner: "Albert Costa" },
  { year: 2002, tournament: "Wimbledon", winner: "Lleyton Hewitt" },
  { year: 2002, tournament: "US Open", winner: "Pete Sampras" },
  { year: 2003, tournament: "Australian Open", winner: "Andre Agassi" },
  { year: 2003, tournament: "French Open", winner: "Juan Carlos Ferrero" },
  { year: 2003, tournament: "Wimbledon", winner: "Roger Federer" },
  { year: 2003, tournament: "US Open", winner: "Andy Roddick" },
  { year: 2004, tournament: "Australian Open", winner: "Roger Federer" },
  { year: 2004, tournament: "French Open", winner: "Gastón Gaudio" },
  { year: 2004, tournament: "Wimbledon", winner: "Roger Federer" },
  { year: 2004, tournament: "US Open", winner: "Roger Federer" },
  { year: 2005, tournament: "Australian Open", winner: "Marat Safin" },
  { year: 2005, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2005, tournament: "Wimbledon", winner: "Roger Federer" },
  { year: 2005, tournament: "US Open", winner: "Roger Federer" },
  { year: 2006, tournament: "Australian Open", winner: "Roger Federer" },
  { year: 2006, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2006, tournament: "Wimbledon", winner: "Roger Federer" },
  { year: 2006, tournament: "US Open", winner: "Roger Federer" },
  { year: 2007, tournament: "Australian Open", winner: "Roger Federer" },
  { year: 2007, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2007, tournament: "Wimbledon", winner: "Roger Federer" },
  { year: 2007, tournament: "US Open", winner: "Roger Federer" },
  { year: 2008, tournament: "Australian Open", winner: "Novak Djokovic" },
  { year: 2008, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2008, tournament: "Wimbledon", winner: "Rafael Nadal" },
  { year: 2008, tournament: "US Open", winner: "Roger Federer" },
  { year: 2009, tournament: "Australian Open", winner: "Rafael Nadal" },
  { year: 2009, tournament: "French Open", winner: "Roger Federer" },
  { year: 2009, tournament: "Wimbledon", winner: "Roger Federer" },
  { year: 2009, tournament: "US Open", winner: "Juan Martín del Potro" },
  { year: 2010, tournament: "Australian Open", winner: "Roger Federer" },
  { year: 2010, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2010, tournament: "Wimbledon", winner: "Rafael Nadal" },
  { year: 2010, tournament: "US Open", winner: "Rafael Nadal" },
  { year: 2011, tournament: "Australian Open", winner: "Novak Djokovic" },
  { year: 2011, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2011, tournament: "Wimbledon", winner: "Novak Djokovic" },
  { year: 2011, tournament: "US Open", winner: "Novak Djokovic" },
  { year: 2012, tournament: "Australian Open", winner: "Novak Djokovic" },
  { year: 2012, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2012, tournament: "Wimbledon", winner: "Roger Federer" },
  { year: 2012, tournament: "US Open", winner: "Andy Murray" },
  { year: 2013, tournament: "Australian Open", winner: "Novak Djokovic" },
  { year: 2013, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2013, tournament: "Wimbledon", winner: "Andy Murray" },
  { year: 2013, tournament: "US Open", winner: "Rafael Nadal" },
  { year: 2014, tournament: "Australian Open", winner: "Stan Wawrinka" },
  { year: 2014, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2014, tournament: "Wimbledon", winner: "Novak Djokovic" },
  { year: 2014, tournament: "US Open", winner: "Marin Čilić" },
  { year: 2015, tournament: "Australian Open", winner: "Novak Djokovic" },
  { year: 2015, tournament: "French Open", winner: "Stan Wawrinka" },
  { year: 2015, tournament: "Wimbledon", winner: "Novak Djokovic" },
  { year: 2015, tournament: "US Open", winner: "Novak Djokovic" },
  { year: 2016, tournament: "Australian Open", winner: "Novak Djokovic" },
  { year: 2016, tournament: "French Open", winner: "Novak Djokovic" },
  { year: 2016, tournament: "Wimbledon", winner: "Andy Murray" },
  { year: 2016, tournament: "US Open", winner: "Stan Wawrinka" },
  { year: 2017, tournament: "Australian Open", winner: "Roger Federer" },
  { year: 2017, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2017, tournament: "Wimbledon", winner: "Roger Federer" },
  { year: 2017, tournament: "US Open", winner: "Rafael Nadal" },
  { year: 2018, tournament: "Australian Open", winner: "Roger Federer" },
  { year: 2018, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2018, tournament: "Wimbledon", winner: "Novak Djokovic" },
  { year: 2018, tournament: "US Open", winner: "Novak Djokovic" },
  { year: 2019, tournament: "Australian Open", winner: "Novak Djokovic" },
  { year: 2019, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2019, tournament: "Wimbledon", winner: "Novak Djokovic" },
  { year: 2019, tournament: "US Open", winner: "Rafael Nadal" },
  { year: 2020, tournament: "Australian Open", winner: "Novak Djokovic" },
  { year: 2020, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2020, tournament: "US Open", winner: "Dominic Thiem" },
  { year: 2021, tournament: "Australian Open", winner: "Novak Djokovic" },
  { year: 2021, tournament: "French Open", winner: "Novak Djokovic" },
  { year: 2021, tournament: "Wimbledon", winner: "Novak Djokovic" },
  { year: 2021, tournament: "US Open", winner: "Daniil Medvedev" },
  { year: 2022, tournament: "Australian Open", winner: "Rafael Nadal" },
  { year: 2022, tournament: "French Open", winner: "Rafael Nadal" },
  { year: 2022, tournament: "Wimbledon", winner: "Novak Djokovic" },
  { year: 2022, tournament: "US Open", winner: "Carlos Alcaraz" },
  { year: 2023, tournament: "Australian Open", winner: "Novak Djokovic" },
  { year: 2023, tournament: "French Open", winner: "Novak Djokovic" },
  { year: 2023, tournament: "Wimbledon", winner: "Carlos Alcaraz" },
  { year: 2023, tournament: "US Open", winner: "Novak Djokovic" },
  { year: 2024, tournament: "Australian Open", winner: "Jannik Sinner" },
  { year: 2024, tournament: "French Open", winner: "Carlos Alcaraz" },
  { year: 2024, tournament: "Wimbledon", winner: "Carlos Alcaraz" },
  { year: 2024, tournament: "US Open", winner: "Jannik Sinner" },
  { year: 2025, tournament: "Australian Open", winner: "Jannik Sinner" },
  { year: 2025, tournament: "French Open", winner: "Carlos Alcaraz" },
  { year: 2025, tournament: "Wimbledon", winner: "Jannik Sinner" },
  { year: 2025, tournament: "US Open", winner: "Carlos Alcaraz" },
  { year: 2026, tournament: "Australian Open", winner: "Carlos Alcaraz" },
];

const playerColors = {
  "Novak Djokovic": "#5B7CFA",
  "Rafael Nadal": "#F26D5B",
  "Roger Federer": "#56C2A8",
  "Pete Sampras": "#C084FC",
  "Andre Agassi": "#F7B955",
  "Björn Borg": "#60A5FA",
  "Jimmy Connors": "#FB7185",
  "Ivan Lendl": "#34D399",
  "John McEnroe": "#A78BFA",
  "Carlos Alcaraz": "#F97316",
  "Jannik Sinner": "#22C55E",
};

const playerImageFiles = {
  "Novak Djokovic": "novak-djokovic.jpg",
  "Rafael Nadal": "rafael-nadal.jpg",
  "Roger Federer": "roger-federer.jpg",
  "Pete Sampras": "pete-sampras.jpg",
  "Björn Borg": "bjorn-borg.jpg",
  "Jimmy Connors": "jimmy-connors.jpg",
  "Andre Agassi": "andre-agassi.jpg",
  "Ivan Lendl": "ivan-lendl.jpg",
  "John McEnroe": "john-mcenroe.jpg",
  "Mats Wilander": "mats-wilander.jpg",
  "Stefan Edberg": "stefan-edberg.jpg",
  "Boris Becker": "boris-becker.jpg",
  "Carlos Alcaraz": "carlos-alcaraz.jpg",
  "Jannik Sinner": "jannik-sinner.jpg",
  "Andy Murray": "andy-murray.jpg",
  "Stan Wawrinka": "stan-wawrinka.jpg",
  "Jim Courier": "jim-courier.jpg",
  "Gustavo Kuerten": "gustavo-kuerten.jpg",
  "Lleyton Hewitt": "lleyton-hewitt.jpg",
  "Guillermo Vilas": "guillermo-vilas.jpg",
  "Ken Rosewall": "ken-rosewall.jpg",
  "Rod Laver": "rod-laver.jpg",
};

const colorPalette = [
  "#5B7CFA",
  "#F26D5B",
  "#56C2A8",
  "#C084FC",
  "#F7B955",
  "#60A5FA",
  "#FB7185",
  "#34D399",
  "#A78BFA",
  "#F97316",
  "#22C55E",
  "#E879F9",
  "#F43F5E",
  "#14B8A6",
  "#F59E0B",
  "#8B5CF6",
  "#06B6D4",
  "#84CC16",
];

function slugify(name) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getDistinctColor(player) {
  if (playerColors[player]) return playerColors[player];

  let hash = 0;
  for (let i = 0; i < player.length; i += 1) {
    hash = player.charCodeAt(i) + ((hash << 5) - hash);
  }

  return colorPalette[Math.abs(hash) % colorPalette.length];
}

function getPlayerImage(player) {
  const filename = playerImageFiles[player] || `${slugify(player)}.jpg`;
  return `/players/${filename}`;
}

function hasConfiguredPlayerImage(player) {
  return Boolean(playerImageFiles[player]);
}

function getInitials(player) {
  return player
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function PlayerAvatar({ player, size = 44, className = "" }) {
  const [failed, setFailed] = useState(false);
  const color = getDistinctColor(player || "Unknown Player");

  if (!player) return null;

  if (failed) {
    return (
      <div
        className={`grid shrink-0 place-items-center rounded-full border border-white/20 font-semibold text-white shadow-lg ${className}`}
        style={{ width: size, height: size, background: color, fontSize: Math.max(11, size * 0.32) }}
      >
        {getInitials(player)}
      </div>
    );
  }

  return (
    <img
      src={getPlayerImage(player)}
      alt={player}
      className={`shrink-0 rounded-full border border-white/30 object-cover shadow-lg ${className}`}
      style={{ width: size, height: size }}
      onError={() => setFailed(true)}
    />
  );
}

const allYears = [...new Set(eventWinners.map((entry) => entry.year))].sort((a, b) => a - b);
const minYear = allYears[0];
const maxYear = allYears[allYears.length - 1];

function getTournamentColor(tournament) {
  const colors = {
    "Australian Open": "#38BDF8",
    "French Open": "#F97316",
    Wimbledon: "#A3E635",
    "US Open": "#818CF8",
  };

  return colors[tournament] || "#E2E8F0";
}

function getCountsThrough(year, tournamentFilter) {
  const counts = new Map();

  eventWinners
    .filter((entry) => entry.year <= year)
    .filter((entry) => tournamentFilter === "All" || entry.tournament === tournamentFilter)
    .forEach((entry) => counts.set(entry.winner, (counts.get(entry.winner) || 0) + 1));

  return [...counts.entries()]
    .map(([player, titles]) => ({
      player,
      titles,
      color: getDistinctColor(player),
      image: getPlayerImage(player),
    }))
    .sort((a, b) => b.titles - a.titles || a.player.localeCompare(b.player));
}

function getTournamentBreakdown(player, year) {
  const rows = tournaments.map((tournament) => ({ tournament, titles: 0 }));

  eventWinners
    .filter((entry) => entry.year <= year && entry.winner === player)
    .forEach((entry) => {
      const row = rows.find((item) => item.tournament === entry.tournament);
      if (row) row.titles += 1;
    });

  return rows;
}

function latestWinners(year) {
  return eventWinners
    .filter((entry) => entry.year === year)
    .sort((a, b) => tournaments.indexOf(a.tournament) - tournaments.indexOf(b.tournament));
}

function getPreviousYear(year) {
  const index = allYears.indexOf(year);
  return index > 0 ? allYears[index - 1] : null;
}

function getRankedWithMovement(year, tournamentFilter, topN) {
  const current = getCountsThrough(year, tournamentFilter);
  const previousYear = getPreviousYear(year);
  const previous = previousYear ? getCountsThrough(previousYear, tournamentFilter) : [];
  const previousRankMap = new Map(previous.map((row, index) => [row.player, index + 1]));

  return current.slice(0, topN).map((row, index) => {
    const currentRank = index + 1;
    const previousRank = previousRankMap.get(row.player) ?? null;

    return {
      ...row,
      rank: currentRank,
      previousRank,
      rankChange: previousRank === null ? null : previousRank - currentRank,
    };
  });
}

function getTournamentButtonClasses(tournament, isActive) {
  const themes = {
    All: {
      active: "bg-gradient-to-r from-[#FFF3B0] via-[#D4AF37] to-[#8C6A00] text-slate-950 shadow-lg shadow-[#D4AF37]/25",
      idle: "border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] hover:text-white",
    },
    "Australian Open": {
      active: "bg-sky-400 text-slate-950 shadow-lg shadow-sky-400/25",
      idle: "border border-sky-400/25 bg-sky-400/10 text-sky-200 hover:bg-sky-400/18 hover:text-white",
    },
    "French Open": {
      active: "bg-orange-500 text-white shadow-lg shadow-orange-500/25",
      idle: "border border-orange-400/25 bg-orange-500/10 text-orange-200 hover:bg-orange-500/18 hover:text-white",
    },
    Wimbledon: {
      active: "bg-lime-400 text-slate-950 shadow-lg shadow-lime-400/25",
      idle: "border border-lime-400/25 bg-lime-500/10 text-lime-200 hover:bg-lime-500/18 hover:text-white",
    },
    "US Open": {
      active: "bg-indigo-400 text-white shadow-lg shadow-indigo-400/25",
      idle: "border border-indigo-400/25 bg-indigo-500/10 text-indigo-200 hover:bg-indigo-500/18 hover:text-white",
    },
  };

  const theme = themes[tournament] || themes.All;
  return isActive ? theme.active : theme.idle;
}

function runDataValidationTests() {
  const invalidTournaments = eventWinners.filter((entry) => !tournaments.includes(entry.tournament));
  const firstYearLeader = getRankedWithMovement(1968, "All", 5)[0];
  const currentLeader = getCountsThrough(maxYear, "All")[0];

  return {
    hasData: eventWinners.length > 0,
    hasValidYearRange: minYear === 1968 && maxYear >= 2026,
    hasOnlyKnownTournaments: invalidTournaments.length === 0,
    firstYearProducesLeader: Boolean(firstYearLeader?.player),
    currentLeaderLooksCorrect: currentLeader?.player === "Novak Djokovic" && currentLeader?.titles >= 24,
  };
}

const dataValidationResults = runDataValidationTests();

function StatPill({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 shadow-inner shadow-white/5">
      <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-bold text-white">{value}</p>
    </div>
  );
}

function RankDeltaBadge({ value }) {
  if (value === null || value === undefined) {
    return <span className="fill-slate-400 text-[10px] font-bold">NEW</span>;
  }

  if (value > 0) {
    return <span className="fill-emerald-300 text-[10px] font-bold">▲ +{value}</span>;
  }

  if (value < 0) {
    return <span className="fill-rose-300 text-[10px] font-bold">▼ {value}</span>;
  }

  return <span className="fill-slate-400 text-[10px] font-bold">—</span>;
}

function PlayerYAxisTick({ x, y, payload, rows }) {
  const row = rows.find((item) => item.player === payload.value);
  if (!row) return null;

  const displayName = row.player.length > 18 ? `${row.player.slice(0, 17)}…` : row.player;
  const changeText = row.rankChange === null ? "NEW" : row.rankChange > 0 ? `▲ +${row.rankChange}` : row.rankChange < 0 ? `▼ ${row.rankChange}` : "—";
  const changeColor = row.rankChange === null ? "#94A3B8" : row.rankChange > 0 ? "#6EE7B7" : row.rankChange < 0 ? "#FDA4AF" : "#94A3B8";

  return (
    <g transform={`translate(${x},${y})`}>
      <text x={-176} y={4} textAnchor="start" fill="#E2E8F0" fontSize="13" fontWeight="700">
        {displayName}
      </text>
      <text x={-12} y={4} textAnchor="end" fill={changeColor} fontSize="10" fontWeight="800">
        {changeText}
      </text>
    </g>
  );
}

function CustomBarWithPhoto(props) {
  const { x, y, width, height, payload, index } = props;
  const safeWidth = Math.max(width, 0);
  const imageSize = Math.min(36, height + 12);
  const imageX = x + safeWidth + 10;
  const imageY = y + height / 2 - imageSize / 2;
  const centerX = imageX + imageSize / 2;
  const centerY = imageY + imageSize / 2;
  const clipId = `player-photo-${index}-${slugify(payload.player)}`;
  const spring = { type: "spring", stiffness: 95, damping: 22, mass: 0.8 };

  return (
    <g>
      <motion.rect
        initial={false}
        animate={{ x, y, width: safeWidth, height }}
        transition={spring}
        rx={11}
        ry={11}
        fill={payload.color}
      />
      <motion.text
        initial={false}
        animate={{ x: x + safeWidth - 10, y: y + height / 2 + 4 }}
        transition={spring}
        textAnchor="end"
        fill="rgba(255,255,255,0.92)"
        fontSize="12"
        fontWeight="700"
      >
        {payload.titles}
      </motion.text>
      <defs>
        <clipPath id={clipId}>
          <motion.circle initial={false} animate={{ cx: centerX, cy: centerY, r: imageSize / 2 }} transition={spring} />
        </clipPath>
      </defs>
      <motion.circle
        initial={false}
        animate={{ cx: centerX, cy: centerY, r: imageSize / 2 + 2 }}
        transition={spring}
        fill="#020617"
        stroke={payload.color}
        strokeWidth={2}
      />
      <motion.image
        initial={false}
        animate={{ x: imageX, y: imageY, width: imageSize, height: imageSize }}
        transition={spring}
        href={payload.image}
        clipPath={`url(#${clipId})`}
        preserveAspectRatio="xMidYMid slice"
      />
      {!hasConfiguredPlayerImage(payload.player) && (
        <motion.text
          initial={false}
          animate={{ x: centerX, y: centerY + 4 }}
          transition={spring}
          textAnchor="middle"
          fill="white"
          fontSize="11"
          fontWeight="700"
        >
          {getInitials(payload.player)}
        </motion.text>
      )}
    </g>
  );
}

function LeaderboardTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-950/95 p-4 text-slate-100 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-3">
        <PlayerAvatar player={row.player} size={48} />
        <div>
          <p className="font-semibold">{row.player}</p>
          <p className="text-sm text-slate-400">
            {row.titles} cumulative major title{row.titles === 1 ? "" : "s"}
          </p>
          <div className="mt-2">
            <RankDeltaBadge value={row.rankChange} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GrandSlamProgress() {
  const [year, setYear] = useState(minYear);
  const [tournamentFilter, setTournamentFilter] = useState("All");
  const [topN, setTopN] = useState(12);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(900);

  useEffect(() => {
    if (!isPlaying) return undefined;

    const timer = window.setInterval(() => {
      setYear((currentYear) => {
        if (currentYear >= maxYear) {
          setIsPlaying(false);
          return maxYear;
        }
        return currentYear + 1;
      });
    }, speed);

    return () => window.clearInterval(timer);
  }, [isPlaying, speed]);

  useEffect(() => {
    const failedTests = Object.entries(dataValidationResults).filter(([, passed]) => !passed);
    if (failedTests.length > 0) {
      console.warn("Grand Slam data validation warnings:", failedTests.map(([name]) => name));
    }
  }, []);

  const ranked = useMemo(() => getRankedWithMovement(year, tournamentFilter, topN), [year, tournamentFilter, topN]);
  const leader = ranked[0];
  const leaderBreakdown = useMemo(() => (leader ? getTournamentBreakdown(leader.player, year) : []), [leader, year]);

  const handlePlayPause = () => {
    if (year >= maxYear) setYear(minYear);
    setIsPlaying((value) => !value);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setYear(minYear);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#050816] text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-[-12rem] top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute right-[-10rem] top-[8rem] h-[30rem] w-[30rem] rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute bottom-[-12rem] left-1/3 h-[34rem] w-[34rem] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="relative z-20 mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 grid gap-6 lg:grid-cols-[1.45fr_0.85fr]"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-8">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.12),transparent_40%)]" />
            <div className="pointer-events-none absolute -right-8 -top-10 hidden lg:block">
              <svg width="220" height="220" viewBox="0 0 220 220" fill="none" className="opacity-20">
                <defs>
                  <linearGradient id="trophyGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFF3B0" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#8C6A00" />
                  </linearGradient>
                </defs>
                <path d="M78 42H142V62C142 87 126 105 110 112C94 105 78 87 78 62V42Z" stroke="url(#trophyGold)" strokeWidth="6" />
                <path d="M78 52H54C54 84 67 101 88 104" stroke="url(#trophyGold)" strokeWidth="6" strokeLinecap="round" />
                <path d="M142 52H166C166 84 153 101 132 104" stroke="url(#trophyGold)" strokeWidth="6" strokeLinecap="round" />
                <path d="M97 118H123" stroke="url(#trophyGold)" strokeWidth="6" strokeLinecap="round" />
                <path d="M90 136H130" stroke="url(#trophyGold)" strokeWidth="6" strokeLinecap="round" />
                <path d="M82 156H138" stroke="url(#trophyGold)" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </div>
            <h1 className="relative max-w-4xl bg-gradient-to-br from-[#FFF3B0] via-[#D4AF37] to-[#8C6A00] bg-clip-text text-5xl font-black tracking-tight text-transparent drop-shadow-[0_0_26px_rgba(212,175,55,0.22)] md:text-7xl">
              Grand Slam Title Race - Men
            </h1>
            <div className="relative mt-6 grid max-w-2xl grid-cols-3 gap-3">
              <StatPill label="Season" value={year} />
              <StatPill label="Leader" value={leader?.titles || 0} />
              <StatPill label="View" value={tournamentFilter === "All" ? "All" : tournamentFilter.split(" ")[0]} />
            </div>
          </div>

          <Card className="overflow-hidden border border-white/10 bg-white/[0.06] text-slate-100 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <CardContent className="relative p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-400 via-fuchsia-400 to-emerald-300" />
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Current leader</p>
              <div className="mt-4 flex items-end justify-between gap-4">
                <div className="flex items-center gap-4">
                  <PlayerAvatar player={leader?.player} size={64} />
                  <div>
                    <p className="text-3xl font-semibold">{leader?.player}</p>
                    <p className="mt-2 text-slate-400">through {year}</p>
                  </div>
                </div>
                <p className="text-6xl font-bold text-white">{leader?.titles || 0}</p>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-300 via-fuchsia-300 to-emerald-300"
                  style={{ width: `${Math.min(100, ((leader?.titles || 0) / 24) * 100)}%` }}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <Card className="mb-6 border border-white/10 bg-white/[0.055] text-slate-100 shadow-2xl shadow-black/25 backdrop-blur-xl">
          <CardContent className="grid gap-5 p-5 md:grid-cols-[1fr_auto_auto] md:items-center">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-medium text-slate-300">Season: {year}</label>
                <span className="text-xs text-slate-500">{minYear}-{maxYear}</span>
              </div>
              <input
                className="w-full accent-white"
                type="range"
                min={minYear}
                max={maxYear}
                step="1"
                value={year}
                onChange={(event) => setYear(Number(event.target.value))}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-white/15 bg-gradient-to-br from-white/15 to-white/[0.04] p-2 shadow-2xl shadow-black/30 backdrop-blur">
              <Button
                className="min-w-32 rounded-2xl bg-gradient-to-r from-white to-slate-200 px-7 py-6 text-base font-black text-slate-950 shadow-lg shadow-white/20 transition-transform hover:scale-[1.04] hover:from-slate-100 hover:to-white"
                onClick={handlePlayPause}
              >
                {isPlaying ? "Pause" : year >= maxYear ? "Replay" : "Play"}
              </Button>
              <Button
                variant="outline"
                className="min-w-28 rounded-2xl border-white/20 bg-white/[0.08] px-6 py-6 text-base font-bold text-white shadow-lg shadow-black/20 transition-transform hover:scale-[1.04] hover:bg-white/[0.13] hover:text-white"
                onClick={handleReset}
              >
                Reset
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 md:col-span-2">
              {["All", ...tournaments].map((tournament) => (
                <Button
                  key={tournament}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition-all duration-200 ${getTournamentButtonClasses(tournament, tournamentFilter === tournament)}`}
                  onClick={() => setTournamentFilter(tournament)}
                >
                  {tournament === "All" ? "All slams" : tournament.replace(" Open", "")}
                </Button>
              ))}
            </div>

            <div className="flex gap-2">
              <select
                className="rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-sm text-slate-200 shadow-inner shadow-black/40"
                value={topN}
                onChange={(event) => setTopN(Number(event.target.value))}
              >
                <option value={8}>Top 8</option>
                <option value={12}>Top 12</option>
                <option value={20}>Top 20</option>
              </select>
              <select
                className="rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-sm text-slate-200 shadow-inner shadow-black/40"
                value={speed}
                onChange={(event) => setSpeed(Number(event.target.value))}
              >
                <option value={1400}>Slow</option>
                <option value={900}>Normal</option>
                <option value={550}>Fast</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Card className="relative overflow-hidden border border-[#D4AF37]/15 bg-gradient-to-br from-white/[0.07] via-white/[0.04] to-white/[0.02] text-slate-100 shadow-2xl shadow-black/25 backdrop-blur-xl">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />
            <div className="pointer-events-none absolute -right-14 top-[-4rem] h-44 w-44 rounded-full bg-[#D4AF37]/10 blur-3xl" />
            <CardContent className="p-5 md:p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <div className="mb-2 inline-flex rounded-full border border-[#D4AF37]/15 bg-[#D4AF37]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-[#F3D77A]">
                    Live leaderboard
                  </div>
                  <h2 className="text-2xl font-black tracking-tight">Leaderboard through {year}</h2>
                  <p className="text-sm text-slate-400">Cumulative major titles in the selected scope.</p>
                </div>
              </div>

              <div className="h-[520px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ranked} layout="vertical" margin={{ top: 8, right: 98, left: 32, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="4 8" stroke="rgba(148,163,184,0.16)" horizontal={false} />
                    <XAxis type="number" allowDecimals={false} stroke="#94A3B8" domain={[0, (dataMax) => dataMax + 2]} />
                    <YAxis
                      dataKey="player"
                      type="category"
                      width={180}
                      stroke="#CBD5E1"
                      tickLine={false}
                      axisLine={false}
                      tick={(props) => <PlayerYAxisTick {...props} rows={ranked} />}
                    />
                    <Tooltip cursor={{ fill: "rgba(148,163,184,0.08)" }} content={<LeaderboardTooltip />} />
                    <Bar
                      dataKey="titles"
                      shape={(props) => <CustomBarWithPhoto {...props} />}
                      isAnimationActive
                      animationDuration={Math.min(speed * 0.8, 900)}
                      animationEasing="ease-in-out"
                    >
                      {ranked.map((entry, index) => (
                        <Cell key={`cell-${entry.player}-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <Card className="overflow-hidden border border-white/10 bg-white/[0.055] text-slate-100 shadow-2xl shadow-black/25 backdrop-blur-xl">
              <CardContent className="p-5 md:p-6">
                <h2 className="text-2xl font-black tracking-tight">Leader breakdown</h2>
                <p className="mb-4 text-sm text-slate-400">Where {leader?.player} titles came from through {year}.</p>
                <div className="space-y-3">
                  {leaderBreakdown.map((row) => (
                    <div key={row.tournament}>
                      <div className="mb-1 flex justify-between text-sm">
                        <span className="text-slate-300">{row.tournament}</span>
                        <span className="font-semibold">{row.titles}</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-slate-950/80">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${leader?.titles ? (row.titles / leader.titles) * 100 : 0}%`,
                            background: getTournamentColor(row.tournament),
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border border-white/10 bg-white/[0.055] text-slate-100 shadow-2xl shadow-black/25 backdrop-blur-xl">
              <CardContent className="p-5 md:p-6">
                <h2 className="text-2xl font-black tracking-tight">Winners in {year}</h2>
                <div className="mt-4 grid gap-3">
                  {latestWinners(year).map((entry, index) => (
                    <motion.div
                      key={`${entry.year}-${entry.tournament}-${index}`}
                      layout
                      initial={false}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: "spring", stiffness: 110, damping: 24 }}
                      className="flex items-center gap-4 rounded-3xl border border-white/10 bg-slate-950/55 p-4 shadow-lg shadow-black/15 backdrop-blur transition-transform hover:scale-[1.015]"
                      style={{ boxShadow: `inset 5px 0 0 ${getTournamentColor(entry.tournament)}` }}
                    >
                      <PlayerAvatar player={entry.winner} size={52} />
                      <div>
                        <p className="text-sm text-slate-400">{entry.tournament}</p>
                        <p className="mt-1 text-lg font-semibold">{entry.winner}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <p className="mt-6 text-sm leading-6 text-slate-500">
          Note: This embedded version uses men singles Open Era results and includes special calendar quirks such as two Australian Opens in 1977 and no Wimbledon in 2020.
        </p>
      </div>
    </div>
  );
}
