import db from "#db/client";
import { createTrack } from "#db/queries/tracks";
import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistWithTracks } from "#db/queries/playlist_tracks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 1; i <= 20; i++) {
    const range = Math.random() * (300000 - 120000) + 120000;
    const time_ms = Math.round(range);
    await createTrack("Track" + i, time_ms);
  }

  const user1 = await createUser("Bocephus", "guitar123");
  const description1 = `This is a country playlist for ${user1.username}`;
  const playlist1 = await createPlaylist("Country", description1, user1.id);
  for (let i = 1; i <= 5; i++) {
    const trackId = i;
    await createPlaylistWithTracks(playlist1.id, trackId);
  }

  const user2 = await createUser("Zebediah", "graciedog");
  const description2 = `This is a chill lofi playlist for ${user2.username}`;
  const playlist2 = await createPlaylist("Chill Lofi", description2, user1.id);
  for (let i = 1; i <= 5; i++) {
    const trackId = 10 + i;
    await createPlaylistWithTracks(playlist2.id, trackId);
  }
}
