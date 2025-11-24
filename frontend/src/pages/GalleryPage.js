import React from 'react';

import ImageGallery from 'react-image-gallery';

const pictures = [
    {
      original: 'images/black-headed-grosbeak-trampoline.jpg',
      thumbnail: 'images/black-headed-grosbeak-trampoline.jpg',
      description: `Photograph of a black-headed grosbeak I took (2019)`,
      originalHeight: '300px',
    },
    {
      original: 'images/house-finch-bird-feeder.jpg',
      thumbnail: 'images/house-finch-bird-feeder.jpg',
      description: `Photograph I took of a house finch at a bird feeder (2019)`,
      originalHeight: '300px',
    },
    {
      original: 'images/song-sparrow-bird-feeder.jpg',
      thumbnail: 'images/song-sparrow-bird-feeder.jpg',
      description: `Photograph I took of a song sparrow at a bird feeder (2019)`,
      originalHeight: '300px',
    },
    {
      original: 'images/figure-drawing-brochure.png',
      thumbnail: 'images/figure-drawing-brochure.png',
      description: `An advertisement brochure for a technical writing project (2023)`,
      originalHeight: '300px',
    },
    {
      original: 'images/girl-crouch-art.png',
      thumbnail: 'images/girl-crouch-art.png',
      description: `A picture I drew since drawing is one of my hobbies (2022)`,
      originalHeight: '300px',
    },
    {
      original: 'images/engineering-resume.png',
      thumbnail: 'images/engineering-resume.png',
      description: `My sample engineering resume for ENGR 101 (2021)`,
      originalHeight: '300px',
    },
    {
      original: 'images/global-warming-material-graph.png',
      thumbnail: 'images/global-warming-material-graph.png',
      description: `A graph that displays the global warming potential for a variety of materials (2021)`,
      originalHeight: '300px',
    },
    {
      original: 'images/sort-function-graph.png',
      thumbnail: 'images/sort-function-graph.png',
      description: `A graph that compares the time complexity of bubble sort vs. insertion sort (2022)`,
      originalHeight: '300px',
    },
    {
      original: 'images/user-integers-macros-assembly-program.png',
      thumbnail: 'images/user-integers-macros-assembly-program.png',
      description: `An x86 Assembly program that takes 10 signed integers and outputs their sum and truncated average (2023)`,
      originalHeight: '300px',
    },
    {
      original: 'images/aurora-borealis-iceland.jpg',
      thumbnail: 'images/aurora-borealis-iceland.jpg',
      description: `Picture of the northern lights during a trip to Iceland (2022)`,
      originalHeight: '300px',
    },
]

function GalleryPage() {
    return (
        <>
          <h2>Gallery</h2>
          <section>
          <article class="gallery">
          <p class="centerButton">Pictures of my past projects and hobbies.</p>
            <ImageGallery items={pictures} />

          </article>
          </section>
        </>
    );
}

export default GalleryPage
