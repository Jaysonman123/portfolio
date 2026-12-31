import { image } from "./images.js";

const videos = import.meta.glob("../assets/web/video/*.mp4", { eager: true, import: "default", query: "?url" });

/** A short clip. Its still picture has the same name, in src/assets/journey. */
const clip = (name, caption) => ({ ...image(`journey/${name}`), video: videos[`../assets/web/video/${name}.mp4`], caption });
const photo = (name, caption) => ({ ...image(`journey/${name}`), caption });

// Oldest first
export const journey = [
  {
    date: "January 2025",
    title: "Arduino Robot Car",
    description: "Built a four-wheel robot car with an Arduino, a motor shield, and DC motors, from bare parts to a car that drives.",
    images: [
      clip("robot-car", "The finished car driving"),
      photo("IMG20250107163836", "The motor shield and battery holders on the first frame"),
      photo("IMG20250107164027", "Fitting the wheels and motors"),
      photo("IMG20250116212157", "Wiring the motor shield"),
    ],
  },
  {
    date: "March 2025",
    title: "RFID Card Reader",
    description: "Connected an RFID module to an Arduino and learned how to detect and read cards.",
    images: [clip("rfid-reader", "Testing cards on the RFID module")],
  },
  {
    date: "August 2025",
    title: "Face Recognition",
    description: "Made a Python program that finds a face on a webcam and shows the right name.",
    images: [clip("face-recognition", "The program recognizing Mark Jayson on camera")],
  },
  {
    date: "November 2026",
    title: "Real-Time AI Video",
    description: "Explored a live AI video API that changes clothes on camera from a reference picture.",
    images: [clip("ai-video", "Trying the Decart video API demo")],
  },
  {
    date: "December 2026",
    title: "Game Object Tracking",
    description: "Used computer vision in Python to track a game character and find the closest block.",
    images: [clip("game-automation", "Testing the tracker in a 2D game")],
  },
  {
    date: "December 2026",
    title: "Product Recognition",
    description: "Put it all together in ScanWork: show a product to the camera and it joins the sale.",
    images: [clip("scanwork", "Testing camera selling in ScanWork")],
  },
];
