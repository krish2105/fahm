# ChatGPT image prompts for Fahm

The app, the offline file and the slides now have built-in pictures: eight simple 3D scenes drawn by code in `fahm-app/scripts/illustrations.html`. Use the prompts below only if you want to replace them with ChatGPT pictures. Save each new picture with the same name as the file it replaces, and delete the old `.jpg`.

## How to use

1. Open a new ChatGPT chat. Paste the **style block** first, then one prompt at a time in the same chat, so the pictures match.
2. Check each picture: no words, no logos, no real people, correct hands.
3. Save each one as PNG with the **exact file name** shown.
4. Put all files in `fahm-app/public/images/`.
5. Restart the app. The pictures appear by themselves.
6. To add them to the offline HTML file, run this inside the `fahm-app` folder, then copy `dist-html/index.html` over `Fahm interactive prototype.html`:

```bash
npm run html
```

For PowerPoint, right-click the picture on the slide and choose **Change Picture**, or use Insert > Pictures. Tell your lecturer the pictures are AI-generated if S P Jain asks for this.

## Style block (paste first)

> For every image in this chat, use one consistent style: soft 3D illustration, like matte clay and paper models photographed in a bright studio. Cool paper-white background (#F4F7F9). Main colours: deep ink blue (#0E2233), clear blue (#00689D) and highlighter yellow (#FFE66B) used only once per image as the focus. Soft daylight, gentle shadows, calm and hopeful mood, plenty of empty space. Characters are fictional adults in their twenties with simple, friendly faces and modest everyday clothes. No text, letters, numbers, logos, flags, watermarks or recognisable buildings. Do not copy any real person.

## Pictures for the app and the HTML file

| File name | Where it appears | Size to ask for |
|---|---|---|
| `moment.png` | Design process, Prototype | Landscape, 16:9 |
| `persona-arrival.png` | Design process, Empathise | Landscape, 4:3 |
| `persona-room.png` | Design process, Empathise | Landscape, 4:3 |
| `persona-change.png` | Design process, Empathise | Landscape, 4:3 |
| `story-1.png` to `story-4.png` | Design process, Prototype | Square, 1:1 |

**moment.png**
> Landscape 16:9. A young renter sits at a small round table in a bright empty flat, holding a two-page contract and pausing to read. One line of the page glows highlighter yellow. Across the table, a letting agent politely holds out a pen. A set of keys lies between them. The renter looks thoughtful, not afraid. Show the contract lines as plain grey bars with no readable text.

**persona-arrival.png**
> Landscape 4:3. A young South Asian man in his mid-twenties has just arrived in a new city. He stands in an empty flat beside one yellow suitcase, looking at his phone, with a set of keys in his other hand. Morning light comes through a large window with simple, generic towers far away. He looks tired but hopeful.

**persona-room.png**
> Landscape 4:3. A young Filipino woman in her mid-twenties stands at the doorway of a small shared room with two neatly made beds and several pairs of shoes by the door. She holds a folded paper and looks unsure. A single yellow blanket is the only bright colour. Respectful and realistic, not gloomy.

**persona-change.png**
> Landscape 4:3. A young Arab man in his late twenties sits on the floor beside an open cardboard box, reading a contract for the first time. A wall calendar with blank squares hangs behind him, with one square marked yellow. He looks serious and focused. Calm room, soft light.

**story-1.png**
> Square. A bright room with an open door. A letting agent points inside, smiling. Two other people wait in the corridor behind a young renter, which creates gentle pressure. A yellow key tag is the only bright accent.

**story-2.png**
> Square. Close view of two hands holding a phone. A long contract scrolls out of the phone like a paper ribbon and curls onto the table. The last part of the ribbon is yellow. Show the lines as plain grey bars with no readable text.

**story-3.png**
> Square. A contract page stands upright like a wall. Three lines lift off the page as blocks: one red, one amber and one green. A young renter stands in front, looking up at them calmly, as if in a small museum. A large yellow highlighter pen leans against the page.

**story-4.png**
> Square. The young renter and the agent sit at the same table, both leaning in to look at one contract together. Two simple speech bubbles above them, one blue and one yellow, both empty. The mood is equal and friendly.

## Optional pictures for PowerPoint

**Slide 1, cover** (replaces the 3D contract)
> Square. A large contract page floats at a slight angle. Three lines lift off it as rounded blocks in red, amber and green. A yellow highlighter pen draws one stroke across the top. Plain paper-white background (#F4F7F9) that fades out at the edges. No people and no readable text.

**Slide 12, closing** (place behind the text and send to back)
> Landscape 16:9. Dark ink-blue background (#0E2233). In the right third, a small open doorway glows with warm yellow light, and a young renter walks through it holding a folded contract and keys. The left two thirds stay empty and dark, so white text can sit there. Quiet and hopeful.
