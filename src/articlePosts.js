import { dictationPosts } from './dictationPosts.js';
import { macGuides } from './macGuides.js';
import { dictationEngineeringPosts } from './dictationEngineeringPosts.js';
import { longDictationPost } from './longDictationPost.js';
import { autotypePost } from './autotypePost.js';
import { audioFilePost } from './audioFilePost.js';
import { medasrPost } from './medasrPost.js';
import { modelsPost } from './modelsPost.js';
import { timeTurnerPost } from './timeTurnerPost.js';
import { granolaImportPost } from './granolaImportPost.js';
import { bodhanPosts } from './bodhanPosts.js';
import { pluginPost } from './pluginPost.js';

export const articlePosts = [...dictationPosts, ...macGuides, ...dictationEngineeringPosts, longDictationPost, autotypePost, audioFilePost, medasrPost, timeTurnerPost, modelsPost, granolaImportPost, pluginPost, ...bodhanPosts];
