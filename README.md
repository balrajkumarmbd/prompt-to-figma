# prompt-to-figma

Hey! 🎨

Want to generate UI structures straight from text? `prompt-to-figma` takes your description and asks OpenAI to spit out a JSON structure representing a Figma vector layer node tree. Perfect for jumpstarting your designs!

## Getting Started

1. Create a `.env` file with your `OPENAI_API_KEY`.
2. Run the tool:
   ```bash
   npx prompt-to-figma "A login form with email, password, and a submit button"
   ```

The JSON will be saved in your current directory as `figma-tree.json`. Have fun!
