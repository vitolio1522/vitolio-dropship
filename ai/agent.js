// AI agent template (Node.js) — run as a scheduled worker or serverless function.
// Responsibilities:
// - Product discovery (calls APIs or scrapes trending lists)
// - Generate product descriptions via OpenAI
// - Create ad copy and email sequences
// Install: npm i openai axios
const axios = require('axios')
const OpenAI = require('openai')

const openai = new OpenAI({apiKey: process.env.OPENAI_API_KEY})

async function generateDescription(product){
  const prompt = `Write a concise 3-sentence conversion-focused ecommerce product description for a Beauty & Fitness product. Title: ${product.title}. Use benefits-first language and a short CTA.`
  const resp = await openai.chat.completions.create({
    model:'gpt-4o-mini',
    messages:[{role:'user',content:prompt}],
    max_tokens:150
  })
  return resp.choices?.[0]?.message?.content ?? ''
}

async function run(){
  const products = require('../products.json')
  for(const p of products){
    const desc = await generateDescription(p)
    console.log('Generated for',p.id, desc)
    // TODO: save to your CMS or product DB
  }
}

if(require.main===module) run().catch(console.error)
