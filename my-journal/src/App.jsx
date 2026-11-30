import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import './index.css';

const data = [
  { id: 1, title: "POSTER 01", desc: "A STUDY IN EXPERIMENTAL LAYOUTS AND BRUTALISM." },
  { id: 2, title: "GRID SYSTEM", desc: "HOW THE 8-POINT RHYTHM DEFINES THE CANVAS." },
  { id: 3, title: "KINETIC TYPE", desc: "EXPLORING THE BOUNDARIES OF TYPOGRAPHY." },
  { id: 4, title: "DIGITAL ART", desc: "SELECTED WORKS FROM THE 2026 ARCHIVE." },
  { id: 5, title: "RAW DESIGN", desc: "MINIMALISM IS NOT ABOUT LACK OF ELEMENTS." },
  { id: 6, title: "STUDIO LIFE", desc: "THE STORY BEHIND EVERY SINGLE PIXELS." },
];

function Card({ item }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="card-container" onClick={() => setFlipped(!flipped)}>
      <motion.div 
        className="card-inner"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
      >
        {/* FRONT FACE */}
        <div className="card-face card-front">
          <h2>{item.title}</h2>
          <div className="footer">
            <span>#{item.id} / ARTWORK</span>
            <ArrowUpRight size={24} strokeWidth={3} />
          </div>
        </div>

        {/* BACK FACE */}
        <div className="card-face card-back">
          <p>{item.desc}</p>
          <div className="footer">
            <span>READ STORY</span>
            <X size={24} strokeWidth={3} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  return (
    <main>
      <header className="header">
        <h1>JOURNAL</h1>
      </header>
      
      <div className="journal-grid">
        {data.map(item => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}
