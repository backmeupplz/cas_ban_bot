import { Context, Extra, Markup } from 'telegraf'
import { ExtraReplyMessage } from 'telegraf/typings/telegram-types'

const plaintextButton = Markup.inlineKeyboard([
  Markup.urlButton(
    '🔐 Post-quantum password manager',
    'https://getplaintext.org/?utm_source=cas-ban-bot&utm_medium=telegram&utm_campaign=help-cas-ban-bot'
  ),
])

export function sendHelp(ctx: Context) {
  const extra = Extra.webPreview(false)
  // Private chats only: in groups the bot is an admin tool
  if (ctx.chat.type === 'private') extra.markup(plaintextButton)
  return ctx.reply(
    'Forward message from any user or send their Telegram ID to this bot and it will check if the user is banned at cas.chat. Sources: bit.ly/390HvpF.',
    extra as ExtraReplyMessage
  )
}
