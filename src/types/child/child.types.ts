import { Gender } from "../index.type";

export interface ChildProfile {
  name?: string;
  age?: number;
  hairColor?: string;
  hairStyle?: string;
  eyeColor?: string;
  skinTone?: string;
  gender?: Gender;
  originalChildImageUrl?: string;
}
