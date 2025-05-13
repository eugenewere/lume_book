import { Gender } from "../index.type";

export interface ChildProfile {
  _id?: string;
  name?: string;
  age?: number;
  hairColor?: string;
  hairStyle?: string;
  eyeColor?: string;
  skinTone?: string;
  gender?: Gender;
  originalChildImageUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
