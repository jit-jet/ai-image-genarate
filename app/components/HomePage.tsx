"use client";

import { useActionState } from "react";
import createImg from "../actions/createImg";

export default function HomePage() {
  const [state, formAction, isPending] = useActionState(createImg, null);

console.log('first',state)

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <form
        action={formAction}
        className="bg-white shadow-lg shadow-indigo-300 rounded-xl p-8 w-lg"
      >
        <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          🎨 post cover Generator
        </h1>

        <div className="space-y-4">
          {/* <input
            type="text"
            name="prompt"
            placeholder="Describe your subject"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          /> */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              main topic or message
            </label>
            <input
              type="text"
              name="topic"
              placeholder="motivational quote about success"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              background photo
            </label>
            <input
              type="text"
              name="background"
              placeholder="a person standing on a mountain / abstract city skyline / minimalist desk setup / creative workspace / nature scenery"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              main quote or title
            </label>
            <input
              type="text"
              name="quote"
              placeholder="Discipline Beats Motivation"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              style
            </label>
            <select
              name="style"
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option>modern</option>
              <option>cinematic</option>
              <option>minimal</option>
              <option>luxury</option>
              <option>aesthetic</option>
              <option>bold</option>
              <option>tech</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mood
            </label>
            <select
              name="Mood"
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option>motivational</option>
              <option>dreamy</option>
              <option>elegant</option>
              <option>high-energy</option>
              <option>calm</option>
              <option>mysterious</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Color Palette
            </label>
            <input
              type="text"
              name="color"
              placeholder="black & gold / pastel pinks / neon blue / monochrome"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              text position
            </label>
            <select
              name="Composition"
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option>centered</option>
              <option>aligned left</option>
              <option>aligned right</option>
              <option>integrated with the photo</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              visual interest
            </label>
            <select
              name="visual"
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option>soft lighting</option>
              <option>cinematic depth of field</option>
              <option>bokeh</option>
              <option>gradient overlays</option>
              <option>subtle reflections</option>
              <option>creative framing</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Background and elements should feel
            </label>
            <select
              name="feel"
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option>natural</option>
              <option>futuristic</option>
              <option>artistic</option>
              <option>professional</option>
              <option>minimalist</option>
            </select>
          </div>

          <button
            // onClick={handleGenerate}
            disabled={isPending}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {isPending ? "Generating..." : "Generate Image"}
          </button>
        </div>

        {state?.imageUrl && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-2">
              Generated Image:
            </h2>
            <img
              src={state?.imageUrl}
              alt="Generated"
              className="w-full rounded-lg shadow-md border"
            />
          </div>
        )}
      </form>
    </div>
  );
}
