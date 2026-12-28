// Normalises Anime.js default-export interop across bundlers (ESM vs CJS).
import anime from 'animejs';

const instance = anime && anime.default ? anime.default : anime;

export default instance;
