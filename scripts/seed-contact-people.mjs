/**
 * Adds the four regional leaders of /contact to Sanity, with their photos.
 *
 *   npm run sanity -- login     (once, in the browser)
 *   npm run seed:contact
 *
 * Safe to run again: a person who already exists (published or as a draft) is
 * skipped, so edits made in the Studio are never overwritten.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { getCliClient } from "sanity/cli";

const CLOUDINARY = "https://res.cloudinary.com/dwbcjcqdt/image/upload";
const PEOPLE = [
  { slug: "prasen-pal", name: "Prasen Pal", location: "Kolkata, India", photo: `${CLOUDINARY}/v1768906075/Prasen_pal_xe5jx8.webp` },
  { slug: "arpit-garg", name: "Arpit Garg", location: "Gurgaon, India", photo: "src/assets/teams/arpitSir.webp" },
  { slug: "narayanan-rajendran", name: "Narayanan Rajendran", location: "Chennai, India", photo: `${CLOUDINARY}/v1768904950/narayanan_er15xk.webp` },
  { slug: "jitendra-khimavat", name: "Jitendra Khimavat", location: "Mumbai, India", photo: `${CLOUDINARY}/v1768898657/jitendra_s8wq8i.webp` },
];

const readPhoto = async (photo) => {
  if (!photo.startsWith("http")) return fs.readFile(path.resolve(photo));
  const res = await fetch(photo);
  if (!res.ok) throw new Error(`Photo not downloaded (${res.status}): ${photo}`);
  return Buffer.from(await res.arrayBuffer());
};

const run = async () => {
  const dryRun = process.argv.includes("--dry-run");
  const client = getCliClient({ apiVersion: "2024-01-01", useCdn: false });

  for (const [index, person] of PEOPLE.entries()) {
    const _id = `contactPerson-${person.slug}`;
    const photo = await readPhoto(person.photo);
    if (dryRun) {
      console.log(`Would add ${person.name}, ${person.location} (photo ${Math.round(photo.length / 1024)} KB)`);
      continue;
    }
    if (await client.fetch("count(*[_id in $ids])", { ids: [_id, `drafts.${_id}`] })) {
      console.log(`Already in Sanity, skipped: ${person.name}`);
      continue;
    }
    const asset = await client.assets.upload("image", photo, { filename: `${person.slug}.webp` });
    await client.createIfNotExists({
      _id,
      _type: "contactPerson",
      name: person.name,
      location: person.location,
      order: index + 1,
      image: { _type: "image", asset: { _type: "reference", _ref: asset._id } },
    });
    console.log(`Added: ${person.name}`);
  }
};

run().catch((error) => {
  console.error(error.message);
  if (error.statusCode === 401) console.error("Log in first: npm run sanity -- login");
  process.exitCode = 1;
});
