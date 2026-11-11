/** Placeholder stock images (Unsplash) used by stories that have no own artwork yet. */

const image = (id: string, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=84`;

export const images = {
  hero: image("photo-1511512578047-dfb367046420", 1900),
  controller: image("photo-1543328011-1c0d628fae09"),
  console: image("photo-1543328011-2272b1a4a00b"),
  arcade: image("photo-1511512578047-dfb367046420"),
  mouse: image("photo-1766601269332-6f012c9e80f9"),
  players: image("photo-1550176593-d107c56ca211"),
  green: image("photo-1631155989170-5b1d86e13cef"),
  particles: image("photo-1786046613175-f1c2eafbe7a0"),
  portal: image("photo-1739288717689-1687e8133358"),
  waves: image("photo-1780729995990-d1a4e99814ac"),
  neon: image("photo-1607983014687-c75af0417134"),
  room: image("photo-1549359139-565694fd8c73"),
  blue: image("photo-1778617844826-5ce7a9f97939"),
  red: image("photo-1784401930662-b9e573c8d79e"),
  abstract: image("photo-1793632301091-cfa3a92a68d8"),
  bunny: image("photo-1763562897911-4499ec2e1d1c"),
};
