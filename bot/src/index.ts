// src/index.ts
import 'dotenv/config';
import { Bot, session, Context } from 'grammy';

// Тип сессии
type MySession = {
  step: string | null;
  data: Record<string, unknown>;
};

// Контекст с сессией
type MyContext = Context & { session: MySession };

if (!process.env.BOT_TOKEN) {
  console.error('ERROR: BOT_TOKEN not set in .env');
  process.exit(1);
}

const bot = new Bot<MyContext>(process.env.BOT_TOKEN);

// In-memory session (подходит для разработки)
bot.use(session({ initial: (): MySession => ({ step: null, data: {} }) }));

// Команда /start
bot.command('start', async (ctx) => {
  await ctx.reply('Привет! Это TypeScript-версия на grammY. Попробуй /survey');
});

// Простой опрос с шагами
bot.command('survey', async (ctx) => {
  ctx.session.step = 'ask_name';
  await ctx.reply('Как тебя зовут?');
});

bot.on('message:text', async (ctx) => {
  const step = ctx.session?.step;
  const text = ctx.message.text ?? '';

  if (step === 'ask_name') {
    ctx.session.data.name = text;
    ctx.session.step = 'ask_age';
    await ctx.reply(`Приятно познакомиться, ${text}! Сколько тебе лет?`);
    return;
  }

  if (step === 'ask_age') {
    ctx.session.data.age = text;
    ctx.session.step = null;
    await ctx.reply(`Запомнил: ${(ctx.session.data.name as string) || '—'}, ${ctx.session.data.age} лет.`);
    return;
  }

  await ctx.reply('Echo: ' + text);
});

// Грейсфул-шатдаун
process.once('SIGINT', () => bot.stop())
process.once('SIGTERM', () => bot.stop());

// Запуск
bot.start();
console.log('Bot started (polling) — TypeScript edition');
