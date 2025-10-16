"use server";
import fs from "node:fs";
import axios from "axios";
import path from "node:path";

export type CreateImgState ={
  imageUrl:string|null
  message: string|null;
  error?:string|null;
}|null
export default async function createImg(
    prevState: CreateImgState,
    formData:FormData  
): Promise<CreateImgState> {

  const payload = {
    prompt:`Create an Instagram post cover for a post about ${formData.get('topic')}.
The design should combine ${formData.get('background')} with bold, artistic typography that clearly displays the main text: "${formData.get('quote')}".

Style: ${formData.get('style')}
Mood: ${formData.get('Mood')}
Color Palette: ${formData.get('color')}
Composition: balanced layout with the photo as background or semi-transparent layer; text placed creatively ${formData.get('Composition')}.

Add visual interest with ${formData.get('visual')}.

Background and elements should feel ${formData.get('feel')} — designed for Instagram (1:1 aspect ratio).

No watermarks, no logos, no extra text other than the quote/title.`,
    output_format: "jpeg",
  };

  // console.log('process.env.api_key',process.env.api_key)
  // console.log('formData',formData)
  // console.log('payload',Date.now())

  // return   { message: "done",imageUrl:null };
  const response = await axios
    .postForm(
      `https://api.stability.ai/v2beta/stable-image/generate/sd3`,
      axios.toFormData(payload, new FormData()),
      {
        validateStatus: undefined,
        responseType: "arraybuffer",
        headers: {
          Authorization: `Bearer ${process.env.api_key??'no api in env'}`,
          Accept: "image/*",
        },
      }
    )
      if (response.status === 200) {
        const fileName = `cover-${Date.now()}.jpeg`
        const filePath = path.join(process.cwd(), "public/generated", fileName);
        fs.writeFileSync(filePath, Buffer.from(response.data));;
        return   { message: "success",imageUrl:`/generated/${fileName}` };
      } else {
        throw new Error(`${response.status}: ${response.data.toString()}`);
      }
  
}
