import { readFileSync } from 'node:fs'

export const name = 'wxmp-publisher'
export const inject = ['skills']

const DESCRIPTION = '微信公众号草稿发布助手：把文章写入草稿箱、编辑草稿、上传封面与正文图片、发表并查询状态、管理永久素材与留言。'

function readSkillContent() {
  const raw = readFileSync(new URL('./skill/SKILL.md', import.meta.url), 'utf8')
  // SKILL.md 的 frontmatter 供人和工具阅读；DSH 运行时注册使用下面的元数据。
  return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trimStart()
}

export function apply(ctx) {
  ctx.skills.register({
    name: 'wxmp-publisher-skill',
    description: DESCRIPTION,
    whenToUse: '用户要求通过 404w 公众号服务上传封面/正文图、创建或修改微信草稿、发表草稿、查询发表状态、管理永久素材或留言时使用。',
    // DSH 在加载技能时会校验顶层 source 必须是字符串；缺失会导致 skill 工具报
    // `loaded skill "wxmp-publisher-skill" source must be a string`。
    source: 'runtime',
    provider: 'dsh-wxmp-publisher',
    content: readSkillContent(),
    invocation: {
      modelInvocable: true,
      userInvocable: true,
    },
    metadata: {
      source: 'dsh-wxmp-publisher',
      server: 'wxmp-publisher-404w',
    },
  })
}
