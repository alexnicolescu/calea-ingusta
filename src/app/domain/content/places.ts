export type MapId = 'israel' | 'east' | 'mediterranean';

export interface MapPlace {
  name: string;
  x: number;
  y: number;
}

/** Where the places of the Bible are, on maps that are 300 units wide (drawn in ui/room/answers). */
export const PLACES: Record<MapId, MapPlace[]> = {
  israel: [
    { name: 'Ierusalim', x: 139, y: 209 },
    { name: 'Betleem', x: 136, y: 217 },
    { name: 'Nazaret', x: 145, y: 110 },
    { name: 'Capernaum', x: 170, y: 90 },
    { name: 'Ierihon', x: 158, y: 199 },
    { name: 'Iope', x: 95, y: 180 },
    { name: 'Cezareea', x: 108, y: 131 },
    { name: 'Muntele Carmel', x: 123, y: 107 },
    { name: 'Tir', x: 136, y: 48 },
    { name: 'Sarepta', x: 145, y: 28 },
    { name: 'Samaria', x: 135, y: 155 },
    { name: 'Sihem', x: 144, y: 163 },
    { name: 'Hebron', x: 127, y: 236 },
    { name: 'Beer-Șeba', x: 99, y: 267 },
    { name: 'Gaza', x: 69, y: 239 },
    { name: 'Marea Moartă', x: 163, y: 239 },
    { name: 'Marea Galileii', x: 172, y: 98 },
    { name: 'Muntele Nebo', x: 185, y: 210 },
    { name: 'Gat', x: 105, y: 217 },
    { name: 'Nain', x: 150, y: 117 },
    { name: 'Damasc', x: 235, y: 23 },
  ],
  east: [
    { name: 'Ur', x: 244, y: 177 },
    { name: 'Haran', x: 143, y: 75 },
    { name: 'Babilon', x: 220, y: 149 },
    { name: 'Ninive', x: 202, y: 83 },
    { name: 'Gosen', x: 41, y: 179 },
    { name: 'Muntele Sinai', x: 71, y: 218 },
    { name: 'Munții Ararat', x: 219, y: 26 },
    { name: 'Susa', x: 275, y: 155 },
    { name: 'Ierusalim', x: 89, y: 163 },
    { name: 'Damasc', x: 104, y: 133 },
  ],
  mediterranean: [
    { name: 'Roma', x: 21, y: 29 },
    { name: 'Malta', x: 42, y: 111 },
    { name: 'Siracuza', x: 51, y: 95 },
    { name: 'Corint', x: 135, y: 84 },
    { name: 'Atena', x: 144, y: 83 },
    { name: 'Filipi', x: 150, y: 41 },
    { name: 'Tesalonic', x: 135, y: 46 },
    { name: 'Bereea', x: 127, y: 48 },
    { name: 'Efes', x: 183, y: 83 },
    { name: 'Troa', x: 170, y: 58 },
    { name: 'Milet', x: 183, y: 89 },
    { name: 'Antiohia', x: 280, y: 107 },
    { name: 'Tars', x: 266, y: 97 },
    { name: 'Listra', x: 238, y: 88 },
    { name: 'Cipru', x: 245, y: 123 },
    { name: 'Creta', x: 157, y: 121 },
    { name: 'Alexandria', x: 211, y: 175 },
    { name: 'Ierusalim', x: 270, y: 168 },
    { name: 'Patmos', x: 175, y: 92 },
    { name: 'Damasc', x: 281, y: 144 },
  ],
};
