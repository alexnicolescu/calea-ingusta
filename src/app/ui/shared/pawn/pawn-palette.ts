export interface Shade {
  name: string;
  color: string;
  dark: string;
}

const shade = (name: string, color: string, dark: string): Shade => ({ name, color, dark });

export const SKIN: Shade[] = [
  shade('Foarte deschis', '#ffe0c7', '#f2c3a2'),
  shade('Deschis', '#f8cba4', '#e5ab80'),
  shade('Măsliniu', '#e0a878', '#c68b5b'),
  shade('Brun', '#b97a4e', '#9a6039'),
  shade('Închis', '#7d4d32', '#633923'),
];

export const HAIR: Shade[] = [
  shade('Negru', '#33293b', '#1f1826'),
  shade('Șaten', '#7a4a2d', '#5a331d'),
  shade('Roșcat', '#c8632d', '#9c4719'),
  shade('Blond', '#edbd55', '#c8943a'),
  shade('Cărunt', '#c3c8d1', '#9aa1ae'),
];

export const FABRIC: Shade[] = [
  shade('Bleumarin', '#2c4a7c', '#1e3459'),
  shade('Albastru', '#3d8bd4', '#2a689f'),
  shade('Turcoaz', '#1f9a94', '#13706c'),
  shade('Coral', '#e8604c', '#b84433'),
  shade('Mov', '#8a62c2', '#664396'),
  shade('Gri', '#77808f', '#575f6d'),
  shade('Maro', '#8a5a3c', '#65402a'),
  shade('Crem', '#efe0bd', '#cdb98d'),
];

export const EYES: Shade[] = [
  shade('Negri', '#2b2436', '#2b2436'),
  shade('Căprui', '#8a5426', '#2b2436'),
  shade('Verzi', '#3f9464', '#2b2436'),
  shade('Albaștri', '#3d8bd4', '#2b2436'),
  shade('Gri', '#7d8b9c', '#2b2436'),
];
