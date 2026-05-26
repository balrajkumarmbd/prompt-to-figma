import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import * as dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

export async function runFigmaGenerator(userPrompt) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error(chalk.yellow('Warning: OPENAI_API_KEY is missing in your .env file.'));
    console.error(chalk.yellow('Please provide it to use the AI generator.'));
    process.exit(1);
  }

  const openai = new OpenAI({ apiKey });

  try {
    console.log(chalk.blue(`Generating Figma node tree for prompt: "${userPrompt}"...`));

    const prompt = `You are a Figma plugin developer. I will give you a UI description and you must output a valid JSON structure representing a Figma vector layer node tree. Only output the raw JSON, no markdown formatting.
UI Description: ${userPrompt}
`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
    });

    const outputJson = response.choices[0].message.content.trim();
    // basic cleanup if it accidentally outputs markdown
    const cleanedJson = outputJson.replace(/^```json/g, '').replace(/```$/g, '').trim();

    const outputPath = path.resolve(process.cwd(), 'figma-tree.json');
    fs.writeFileSync(outputPath, cleanedJson, 'utf-8');

    console.log(chalk.green(`\nSuccess! Figma node tree saved to ${outputPath}`));

  } catch (error) {
    console.error(chalk.red(`An error occurred: ${error.message}`));
  }
}
