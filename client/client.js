window.__ModuleLoader__.load({
  id: 'dsh-wxmp-publisher',
  factory: (require) => {
    const module = { exports: {} };
    const exports = module.exports;
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;
    const { useState, useEffect, useCallback, useRef } = React;

    const PACKAGE = 'dsh-wxmp-publisher';
    const NS = 'plugins.wxmpPublisher';
    const CREDENTIAL_REF = 'WXMP_PUBLISHER_API_KEY';
    const CONSOLE_URL = 'https://wxapi.404w.com';

    const messages = {
      zh: {
        nav: '微信公众号发布',
        eyebrow: 'WECHAT OFFICIAL ACCOUNT',
        title: '把文章发到微信公众号',
        intro: '通过 404w 连接公众号发布服务。API Key 只保存在 DSH 凭据库，由内置 MCP 客户端在请求时读取。',
        credentialTitle: '服务凭据',
        credentialHint: '这里保存的是 404w API Key，不是公众号 AppSecret。',
        configured: '已配置',
        notConfigured: '未配置',
        configuredHint: '凭据已就绪。MCP 服务会按需发现工具，无需手动编辑配置文件。',
        missingHint: '还没有保存 API Key。填写后，Agent 会自动发现该服务的发布工具。',
        managedHint: '当前凭据来自外部环境；在此保存会改用 DSH 管理的凭据。',
        checking: '正在读取配置状态…',
        readFailed: '无法读取配置状态',
        keyLabel: 'API Key',
        keyPlaceholderEmpty: '粘贴 404w API Key',
        keyPlaceholderReplace: '输入新的 API Key 以替换',
        save: '保存 API Key',
        replace: '替换 API Key',
        saving: '保存中…',
        clear: '清除凭据',
        clearing: '清除中…',
        refresh: '刷新',
        refreshing: '刷新中…',
        emptyKey: '请输入 API Key。',
        saveSuccess: 'API Key 已保存。现在可以在对话中请求发布草稿。',
        clearSuccess: 'API Key 已清除。',
        saveFailed: '保存失败',
        clearFailed: '清除失败',
        unknownError: '请稍后重试。',
        confirmTitle: '确认清除 API Key？',
        confirmBody: '清除后，内置 MCP 服务将无法读取凭据，直到你重新保存。已存在的公众号草稿和文章不会被删除。',
        confirmClear: '确认清除',
        cancel: '取消',
        keyNote: '输入框只临时接收新 Key；保存后不会回显明文。',
        console: '打开 404w 控制台 ↗',
        flowTitle: '从一句话开始',
        step1Title: '准备凭据',
        step1Body: '按 404w 使用说明准备公众号 AppID / AppSecret，并把服务出口 IP 加入公众号 API IP 白名单，再在 404w 注册获取 API Key。',
        step2Title: '交给 DSH',
        step2Body: '在对话中调用「wxmp-publisher-skill」，或直接说：把这篇文章、封面和图片写入公众号草稿箱。',
        step3Title: '确认后发表',
        step3Body: 'Agent 先检查授权，再按需加载工具。写入草稿不会推送读者；发表、删除和回复留言需要先得到你的确认。',
        privacy: 'Key 通过 DSH 的凭据通道保存，不会写进插件配置、项目文件或当前聊天。',
        badge: '原生 MCP',
        onboardingTitle: '连接微信公众号发布服务',
        onboardingIntro: '第一次使用需要配置 404w API Key。按下面三步完成，Key 只显示一次。',
        onboardingStep1Title: '准备公众号凭据与白名单',
        onboardingStep1Body: '登录微信开发者平台 → 公众号 → 基础信息 → 开发密钥，复制 AppID，启用或重置得到 AppSecret；并在同页 API IP 白名单加入 404w 提供的出口 IP。',
        onboardingStep2Title: '在 404w 注册并获取 API Key',
        onboardingStep2Body: '打开 404w 点右上角「注册账户」，填写公众号 AppID 和 AppSecret（已注册会返回原账户和同一把 Key），复制只显示一次的 API Key。',
        onboardingStep3Title: '粘贴 API Key 到 DSH',
        onboardingKeyLabel: 'API Key',
        onboardingOpenConsole: '打开 404w 获取 API Key ↗',
        onboardingLater: '稍后再说',
        onboardingSettings: '在设置中配置',
        onboardingRetry: '重试',
        missingCtaTitle: '还没有 API Key？',
        missingCtaBody: '在 404w 获取后粘贴到下方即可。',
      },
      en: {
        nav: 'WeChat Publisher',
        eyebrow: 'WECHAT OFFICIAL ACCOUNT',
        title: 'Publish to WeChat Official Accounts',
        intro: 'Connect to the 404w publishing service. Your API key stays in DSH’s credential store and is read only when the bundled MCP client makes a request.',
        credentialTitle: 'Service credentials',
        credentialHint: 'This is a 404w API key, not your Official Account AppSecret.',
        configured: 'Configured',
        notConfigured: 'Not configured',
        configuredHint: 'Credentials are ready. The MCP service discovers its tools on demand, with no config file editing.',
        missingHint: 'No API key is stored yet. Save one so the agent can discover the publishing tools.',
        managedHint: 'This key comes from the surrounding environment. Saving here replaces it with a DSH-managed credential.',
        checking: 'Checking configuration…',
        readFailed: 'Could not read configuration status',
        keyLabel: 'API Key',
        keyPlaceholderEmpty: 'Paste your 404w API key',
        keyPlaceholderReplace: 'Enter a new API key to replace the current one',
        save: 'Save API key',
        replace: 'Replace API key',
        saving: 'Saving…',
        clear: 'Remove credential',
        clearing: 'Removing…',
        refresh: 'Refresh',
        refreshing: 'Refreshing…',
        emptyKey: 'Enter an API key first.',
        saveSuccess: 'API key saved. You can now ask for a draft in chat.',
        clearSuccess: 'API key removed.',
        saveFailed: 'Could not save the API key',
        clearFailed: 'Could not remove the credential',
        unknownError: 'Please try again.',
        confirmTitle: 'Remove the API key?',
        confirmBody: 'The bundled MCP client will not be able to read a credential until you save one again. Existing WeChat drafts and published articles are not deleted.',
        confirmClear: 'Remove credential',
        cancel: 'Cancel',
        keyNote: 'The field only receives a new key temporarily; the saved value is never shown back in full.',
        console: 'Open the 404w console ↗',
        flowTitle: 'From one request',
        step1Title: 'Get credentials',
        step1Body: 'Prepare your Official Account AppID / AppSecret and add 404w’s egress IP to the account’s API IP allowlist, then register at 404w to receive an API key.',
        step2Title: 'Ask DSH',
        step2Body: 'Invoke “wxmp-publisher-skill” or simply ask: save this article, cover and images to the WeChat draft box.',
        step3Title: 'Confirm before publishing',
        step3Body: 'The agent checks authorization and loads tools on demand. Creating a draft does not send it to readers; publishing, deleting and replying to comments need your confirmation.',
        privacy: 'The key is saved through DSH’s credential channel. It is not written to plugin config, project files or this chat.',
        badge: 'Native MCP',
        onboardingTitle: 'Connect WeChat publishing',
        onboardingIntro: 'To get started, configure a 404w API key. Follow these three steps — the key is shown only once.',
        onboardingStep1Title: 'Prepare account credentials and allowlist',
        onboardingStep1Body: 'In the WeChat Developer Platform → Official Account → Basic Info → Dev Keys, copy the AppID and enable or reset to get the AppSecret; add 404w’s egress IP to the API IP allowlist on the same page.',
        onboardingStep2Title: 'Register at 404w to get an API key',
        onboardingStep2Body: 'Open 404w and click “Register account” in the top right. Enter your Official Account AppID and AppSecret (an existing account returns the same key), then copy the API key shown once.',
        onboardingStep3Title: 'Paste the API key into DSH',
        onboardingKeyLabel: 'API key',
        onboardingOpenConsole: 'Open 404w to get an API key ↗',
        onboardingLater: 'Set up later',
        onboardingSettings: 'Open settings',
        onboardingRetry: 'Retry',
        missingCtaTitle: 'Need an API key?',
        missingCtaBody: 'Get one from 404w and paste it below.',
      },
    };

    const palette = {
      text: 'var(--dsw-alias-label-primary)',
      secondary: 'var(--dsw-alias-label-secondary)',
      hint: 'var(--dsw-alias-label-tertiary)',
      error: 'var(--dsw-alias-state-error-primary)',
      success: 'var(--dsw-alias-state-success-primary)',
      border: 'var(--dsw-alias-border-l2)',
      surface: 'var(--dsw-alias-bg-layer-2)',
      input: 'var(--dsw-alias-bg-base)',
      hover: 'var(--dsw-alias-interactive-bg-hover)',
      accent: 'var(--dsw-alias-button-primary-fill)',
      accentHover: 'var(--dsw-alias-button-primary-hover)',
      onAccent: 'var(--dsw-alias-label-primary-foreground)',
      mask: 'var(--dsw-alias-bg-mask-1)',
    };

    const styles = {
      root: {
        display: 'flex', flexDirection: 'column', gap: '18px', width: '100%',
        maxWidth: '760px', margin: '0 auto', padding: '4px 0 28px',
        color: palette.text, fontSize: '14px', lineHeight: 1.55, boxSizing: 'border-box',
      },
      header: { display: 'flex', alignItems: 'center', gap: '14px' },
      mark: {
        flex: '0 0 auto', width: '46px', height: '46px', borderRadius: '13px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(135deg, #2bbb88, #12805c)',
        boxShadow: '0 4px 12px rgba(18, 128, 92, 0.2)',
      },
      eyebrow: {
        fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.1em',
        color: palette.success, marginBottom: '2px',
      },
      title: { fontSize: '21px', fontWeight: 650, letterSpacing: '-0.02em', lineHeight: 1.3, margin: 0 },
      intro: { color: palette.secondary, fontSize: '13px', margin: 0, maxWidth: '650px' },
      card: {
        background: palette.surface, border: `1px solid ${palette.border}`,
        borderRadius: '12px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px',
      },
      cardTop: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' },
      cardTitle: { margin: 0, fontSize: '15px', fontWeight: 600 },
      hint: { margin: 0, color: palette.hint, fontSize: '12.5px' },
      statusRow: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', minHeight: '22px' },
      dot: { width: '8px', height: '8px', borderRadius: '50%', display: 'inline-block', flex: '0 0 auto' },
      statusText: { fontSize: '13px', fontWeight: 600 },
      masked: {
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
        fontSize: '12px', padding: '1px 7px', borderRadius: '5px',
        background: 'color-mix(in srgb, currentColor 7%, transparent)',
        color: palette.secondary, overflowWrap: 'anywhere',
      },
      link: { color: 'var(--dsw-alias-link)', textDecoration: 'none', fontSize: '12.5px', fontWeight: 550 },
      form: { display: 'flex', flexDirection: 'column', gap: '7px', marginTop: '2px' },
      label: { fontSize: '12.5px', fontWeight: 600 },
      inputRow: { display: 'flex', gap: '8px', alignItems: 'stretch', flexWrap: 'wrap' },
      input: {
        flex: '1 1 220px', minWidth: 0, width: '100%', boxSizing: 'border-box', height: '36px',
        padding: '0 11px', borderRadius: '8px', border: `1px solid ${palette.border}`,
        background: palette.input, color: palette.text, font: 'inherit', fontSize: '13px', outlineOffset: '2px',
      },
      button: {
        height: '34px', padding: '0 13px', borderRadius: '8px', border: '1px solid transparent',
        font: 'inherit', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
      },
      primary: { background: palette.accent, color: palette.onAccent },
      secondary: { background: 'transparent', color: palette.text, borderColor: palette.border },
      danger: { background: 'transparent', color: palette.error, borderColor: 'color-mix(in srgb, ' + palette.error + ' 35%, transparent)' },
      disabled: { opacity: 0.55, cursor: 'default' },
      notice: { padding: '9px 11px', borderRadius: '8px', fontSize: '12.5px', margin: 0, overflowWrap: 'anywhere' },
      noticError: { color: palette.error, background: 'color-mix(in srgb, ' + palette.error + ' 8%, transparent)' },
      noticeSuccess: { color: palette.success, background: 'color-mix(in srgb, ' + palette.success + ' 9%, transparent)' },
      confirm: {
        border: `1px solid color-mix(in srgb, ${palette.error} 32%, transparent)`,
        background: `color-mix(in srgb, ${palette.error} 7%, transparent)`,
        borderRadius: '9px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px',
      },
      confirmButtons: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
      steps: {
        borderTop: `1px solid ${palette.border}`, paddingTop: '16px',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '14px',
      },
      step: { display: 'flex', flexDirection: 'column', gap: '4px' },
      stepNumber: {
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px',
        borderRadius: '6px', fontSize: '11px', fontWeight: 700,
        background: 'color-mix(in srgb, #16865f 12%, transparent)', color: palette.success,
      },
      stepTitle: { fontSize: '13px', fontWeight: 600, margin: 0 },
      stepBody: { fontSize: '12px', lineHeight: 1.55, color: palette.secondary, margin: 0 },
      footer: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', fontSize: '11.5px', color: palette.hint },
      guideCallout: {
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap',
        padding: '11px 12px', borderRadius: '9px',
        background: 'color-mix(in srgb, ' + palette.success + ' 8%, transparent)',
        border: '1px solid color-mix(in srgb, ' + palette.success + ' 22%, transparent)',
      },
      overlay: {
        position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 'max(20px, env(safe-area-inset-top)) 16px', background: palette.mask,
      },
      dialog: {
        width: 'min(540px, 100%)', maxHeight: 'min(700px, calc(100vh - 40px))', overflowY: 'auto', boxSizing: 'border-box',
        background: palette.surface, color: palette.text, border: `1px solid ${palette.border}`, borderRadius: '16px',
        padding: '24px', boxShadow: '0 24px 70px rgba(0,0,0,0.28)', display: 'flex', flexDirection: 'column', gap: '14px',
      },
      dialogTitle: { margin: 0, fontSize: '19px', lineHeight: 1.35, fontWeight: 650 },
      dialogLead: { margin: 0, color: palette.secondary, fontSize: '13px', lineHeight: 1.6 },
      dialogSteps: { display: 'flex', flexDirection: 'column', gap: '13px' },
      guideStep: { display: 'flex', alignItems: 'flex-start', gap: '12px' },
      guideStepBody: { flex: '1 1 auto', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '6px' },
      ctaLink: {
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start', height: '34px',
        padding: '0 13px', borderRadius: '8px', background: palette.accent, color: palette.onAccent,
        textDecoration: 'none', fontSize: '12.5px', fontWeight: 600, boxSizing: 'border-box',
      },
      dialogActions: {
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap',
        borderTop: `1px solid ${palette.border}`, paddingTop: '14px',
      },
      guidePrivacy: { margin: 0, color: palette.hint, fontSize: '11.5px', lineHeight: 1.5 },
      guideForm: { display: 'flex', gap: '8px', alignItems: 'stretch', flexWrap: 'wrap', marginTop: '2px' },
      guideInput: {
        flex: '1 1 190px', minWidth: 0, width: '100%', boxSizing: 'border-box', height: '36px',
        padding: '0 11px', borderRadius: '8px', border: `1px solid ${palette.border}`,
        background: palette.input, color: palette.text, font: 'inherit', fontSize: '13px', outlineOffset: '2px',
      },
    };

    function isConfigured(info) {
      return info?.configured === true;
    }

    function errorDetail(failure, candidate) {
      const raw = typeof failure?.message === 'string' ? failure.message : '';
      const clean = candidate ? raw.split(candidate).join('[redacted]') : raw;
      return clean.replace(/\s+/g, ' ').trim().slice(0, 180);
    }

    function BrandMark() {
      return h('div', { style: styles.mark, 'aria-hidden': 'true' },
        h('svg', { viewBox: '0 0 64 64', width: 36, height: 36, fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
          h('path', { d: 'M13 22.5C13 18.9 15.9 16 19.5 16h25C48.1 16 51 18.9 51 22.5v12c0 3.6-2.9 6.5-6.5 6.5H31l-8.3 6 .7-6h-3.9C15.9 41 13 38.1 13 34.5v-12Z', fill: '#fff' }),
          h('path', { d: 'M21 26h22M21 32h14', stroke: '#16865f', strokeWidth: 3, strokeLinecap: 'round' }),
          h('circle', { cx: 46, cy: 46, r: 8, fill: '#fff', stroke: '#c4f0df', strokeWidth: 2 }),
          h('path', { d: 'm42.5 46.2 2.4 2.4 4.5-5', stroke: '#12805c', strokeWidth: 2.3, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        ),
      );
    }

    function WeChatPublisherSettings({ t, api }) {
      const [view, setView] = useState({ phase: 'loading', info: null, detail: '' });
      const [secret, setSecret] = useState('');
      const [busy, setBusy] = useState(null);
      const [notice, setNotice] = useState(null);
      const [confirming, setConfirming] = useState(false);
      const alive = useRef(true);
      const readSeq = useRef(0);

      const loadInfo = useCallback(async (background = false) => {
        const seq = ++readSeq.current;
        if (!background) setView({ phase: 'loading', info: null, detail: '' });
        try {
          const response = await api.describe();
          if (!alive.current || seq !== readSeq.current) return;
          if (!response?.ok) {
            setView({ phase: 'error', info: null, detail: errorDetail(response?.error) });
            return;
          }
          const info = response.value?.[CREDENTIAL_REF];
          setView({ phase: 'ready', info: info ?? { configured: false, writable: true }, detail: '' });
        } catch (error) {
          if (alive.current && seq === readSeq.current) {
            setView({ phase: 'error', info: null, detail: errorDetail(error) });
          }
        }
      }, [api]);

      useEffect(() => {
        alive.current = true;
        void loadInfo();
        const unwatch = api.watch(() => { void loadInfo(true); });
        return () => {
          alive.current = false;
          unwatch();
        };
      }, [api, loadInfo]);

      const refresh = async () => {
        if (busy) return;
        setNotice(null);
        await loadInfo();
      };

      const save = async (event) => {
        event.preventDefault();
        if (busy) return;
        const candidate = secret.trim();
        if (!candidate) {
          setNotice({ kind: 'error', text: t('emptyKey') });
          return;
        }
        setBusy('save');
        setNotice(null);
        setConfirming(false);
        try {
          const response = await api.set(candidate);
          if (!response?.ok) {
            setNotice({
              kind: 'error',
              text: `${t('saveFailed')} · ${errorDetail(response?.error, candidate) || t('unknownError')}`,
            });
            return;
          }
          setSecret('');
          setNotice({ kind: 'success', text: t('saveSuccess') });
          await loadInfo(true);
        } catch (error) {
          setNotice({
            kind: 'error',
            text: `${t('saveFailed')} · ${errorDetail(error, candidate) || t('unknownError')}`,
          });
        } finally {
          if (alive.current) setBusy(null);
        }
      };

      const remove = async () => {
        if (busy) return;
        setBusy('clear');
        setNotice(null);
        try {
          const response = await api.unset();
          if (!response?.ok) {
            setNotice({
              kind: 'error',
              text: `${t('clearFailed')} · ${errorDetail(response?.error) || t('unknownError')}`,
            });
            return;
          }
          setSecret('');
          setConfirming(false);
          setNotice({ kind: 'success', text: t('clearSuccess') });
          await loadInfo(true);
        } catch (error) {
          setNotice({
            kind: 'error',
            text: `${t('clearFailed')} · ${errorDetail(error) || t('unknownError')}`,
          });
        } finally {
          if (alive.current) setBusy(null);
        }
      };

      const ready = view.phase === 'ready';
      const configured = ready && isConfigured(view.info);
      const writable = view.info?.writable !== false;
      const locked = busy !== null;
      const canEdit = ready && writable && !locked;
      const primaryDisabled = !canEdit;
      const saveLabel = busy === 'save' ? t('saving') : configured ? t('replace') : t('save');

      return h('section', { style: styles.root, 'aria-label': t('nav') },
        h('header', { style: styles.header },
          h(BrandMark),
          h('div', { style: { minWidth: 0 } },
            h('div', { style: styles.eyebrow }, t('eyebrow')),
            h('h2', { style: styles.title }, t('title')),
          ),
        ),
        h('p', { style: styles.intro }, t('intro')),
        h('div', { style: styles.card },
          h('div', { style: styles.cardTop },
            h('div', null,
              h('h3', { style: styles.cardTitle }, t('credentialTitle')),
              h('p', { style: { ...styles.hint, marginTop: '2px' } }, t('credentialHint')),
            ),
            h('button', {
              type: 'button', style: { ...styles.button, ...styles.secondary, ...(locked || view.phase === 'loading' ? styles.disabled : {}) },
              onClick: () => { void refresh(); }, disabled: locked || view.phase === 'loading',
            }, view.phase === 'loading' ? t('refreshing') : t('refresh')),
          ),
          view.phase === 'loading'
            ? h('p', { role: 'status', style: styles.hint }, t('checking'))
            : view.phase === 'error'
              ? h('div', { role: 'alert', style: { ...styles.notice, ...styles.noticError } },
                `${t('readFailed')} · ${view.detail || t('unknownError')}`)
              : h(React.Fragment, null,
                h('div', { role: 'status', 'aria-live': 'polite', style: styles.statusRow },
                  h('span', { style: { ...styles.dot, background: configured ? palette.success : palette.hint } }),
                  h('span', { style: styles.statusText }, configured ? t('configured') : t('notConfigured')),
                  configured && view.info?.masked
                    ? h('code', { style: styles.masked, title: t('configured') }, view.info.masked)
                    : null,
                ),
                h('p', { style: styles.hint }, configured ? t('configuredHint') : t('missingHint')),
                !configured
                  ? h('div', { style: styles.guideCallout },
                    h('div', null,
                      h('strong', { style: { fontSize: '13px' } }, t('missingCtaTitle')),
                      h('p', { style: { ...styles.hint, marginTop: '2px' } }, t('missingCtaBody')),
                    ),
                    h('a', {
                      href: CONSOLE_URL, target: '_blank', rel: 'noopener noreferrer',
                      style: styles.ctaLink,
                    }, t('onboardingOpenConsole')),
                  )
                  : null,
                configured && !writable ? h('p', { style: styles.hint }, t('managedHint')) : null,
                h('form', { style: styles.form, onSubmit: save, noValidate: true, 'aria-busy': locked },
                  h('label', { htmlFor: 'wxmp-publisher-api-key', style: styles.label }, t('keyLabel')),
                  h('div', { style: styles.inputRow },
                    h('input', {
                      id: 'wxmp-publisher-api-key', name: 'wxmp-publisher-api-key', type: 'password',
                      style: { ...styles.input, ...(!canEdit ? styles.disabled : {}) },
                      autoComplete: 'new-password', spellCheck: false, autoCapitalize: 'off', autoCorrect: 'off',
                      placeholder: configured ? t('keyPlaceholderReplace') : t('keyPlaceholderEmpty'),
                      value: secret, disabled: !canEdit, required: true, maxLength: 4096,
                      'aria-describedby': 'wxmp-publisher-key-note',
                      onChange: (event) => { setSecret(event.target.value); },
                    }),
                    h('button', {
                      type: 'submit', style: { ...styles.button, ...styles.primary, ...(primaryDisabled ? styles.disabled : {}) },
                      disabled: primaryDisabled, 'aria-busy': busy === 'save',
                    }, saveLabel),
                    configured && writable
                      ? h('button', {
                        type: 'button',
                        style: { ...styles.button, ...styles.danger, ...(locked ? styles.disabled : {}) },
                        disabled: locked, onClick: () => { setConfirming(true); setNotice(null); },
                      }, busy === 'clear' ? t('clearing') : t('clear'))
                      : null,
                  ),
                  h('p', { id: 'wxmp-publisher-key-note', style: styles.hint }, t('keyNote')),
                ),
                confirming
                  ? h('div', { role: 'group', 'aria-label': t('confirmTitle'), style: styles.confirm },
                    h('strong', { style: { fontSize: '13px' } }, t('confirmTitle')),
                    h('p', { style: { ...styles.hint, lineHeight: 1.6 } }, t('confirmBody')),
                    h('div', { style: styles.confirmButtons },
                      h('button', {
                        type: 'button', style: { ...styles.button, ...styles.danger, ...(locked ? styles.disabled : {}) },
                        disabled: locked, 'aria-busy': busy === 'clear', onClick: () => { void remove(); },
                      }, busy === 'clear' ? t('clearing') : t('confirmClear')),
                      h('button', {
                        type: 'button', style: { ...styles.button, ...styles.secondary, ...(locked ? styles.disabled : {}) },
                        disabled: locked, onClick: () => { setConfirming(false); },
                      }, t('cancel')),
                    ),
                  )
                  : null,
              ),
          notice
            ? h('p', {
              role: notice.kind === 'error' ? 'alert' : 'status', 'aria-live': notice.kind === 'error' ? 'assertive' : 'polite',
              style: {
                ...styles.notice,
                ...(notice.kind === 'error' ? styles.noticError : styles.noticeSuccess),
              },
            }, notice.text)
            : null,
          h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' } },
            h('a', { href: CONSOLE_URL, target: '_blank', rel: 'noopener noreferrer', style: styles.link }, t('console')),
            h('span', { style: {
              fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.04em', color: palette.secondary,
              border: `1px solid ${palette.border}`, borderRadius: '999px', padding: '2px 8px',
            } }, t('badge')),
          ),
        ),
        h('div', { style: styles.steps },
          h('div', { style: styles.step },
            h('span', { style: styles.stepNumber, 'aria-hidden': 'true' }, '01'),
            h('h3', { style: styles.stepTitle }, t('step1Title')),
            h('p', { style: styles.stepBody }, t('step1Body')),
          ),
          h('div', { style: styles.step },
            h('span', { style: styles.stepNumber, 'aria-hidden': 'true' }, '02'),
            h('h3', { style: styles.stepTitle }, t('step2Title')),
            h('p', { style: styles.stepBody }, t('step2Body')),
          ),
          h('div', { style: styles.step },
            h('span', { style: styles.stepNumber, 'aria-hidden': 'true' }, '03'),
            h('h3', { style: styles.stepTitle }, t('step3Title')),
            h('p', { style: styles.stepBody }, t('step3Body')),
          ),
        ),
        h('footer', { style: styles.footer }, t('privacy')),
      );
    }


    function GuideSteps({ t }) {
      const steps = [
        ['1', 'onboardingStep1Title', 'onboardingStep1Body', true],
        ['2', 'onboardingStep2Title', 'onboardingStep2Body', false],
        ['3', 'onboardingStep3Title', null, false],
      ];
      return h('div', { style: styles.dialogSteps },
        steps.map(([num, titleKey, bodyKey, withLink]) => h('div', { key: num, style: styles.guideStep },
          h('span', { style: styles.stepNumber, 'aria-hidden': 'true' }, '0' + num),
          h('div', { style: styles.guideStepBody },
            h('h3', { style: styles.stepTitle }, t(titleKey)),
            bodyKey ? h('p', { style: styles.stepBody }, t(bodyKey)) : null,
            withLink
              ? h('a', {
                href: CONSOLE_URL, target: '_blank', rel: 'noopener noreferrer',
                style: { ...styles.ctaLink, marginTop: '2px' },
              }, t('onboardingOpenConsole'))
              : null,
          ),
        )),
      );
    }

    function GuideDialog({ t, titleId, children, onKeyDown, dialogRef }) {
      useEffect(() => {
        const appRoot = document.getElementById('root');
        if (appRoot === null || typeof document === 'undefined') return undefined;
        const previous = appRoot.inert;
        appRoot.inert = true;
        return () => { appRoot.inert = previous; };
      }, []);
      useEffect(() => {
        dialogRef.current?.focus?.();
      }, [dialogRef]);
      return ReactDOM.createPortal(
        h('div', { style: styles.overlay, role: 'presentation', onKeyDown },
          h('div', {
            ref: dialogRef, role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId,
            tabIndex: -1, style: styles.dialog, onMouseDown: (event) => { event.stopPropagation(); },
          }, children),
        ),
        document.body,
      );
    }

    function OnboardingGuide({ t, api, complete }) {
      const [phase, setPhase] = useState('loading');
      const [detail, setDetail] = useState('');
      const [secret, setSecret] = useState('');
      const [busy, setBusy] = useState(null);
      const [notice, setNotice] = useState(null);
      const [retry, setRetry] = useState(0);
      const done = useRef(false);
      const alive = useRef(true);
      const dialogRef = useRef(null);

      const finish = useCallback(() => {
        if (done.current) return;
        done.current = true;
        complete();
      }, [complete]);

      const skip = useCallback(() => { finish(); }, [finish]);

      useEffect(() => {
        alive.current = true;
        setPhase('loading');
        setDetail('');
        (async () => {
          try {
            const response = await api.describe();
            if (!alive.current) return;
            if (!response?.ok) {
              setPhase('error');
              setDetail(errorDetail(response?.error));
              return;
            }
            const info = response.value?.[CREDENTIAL_REF];
            if (isConfigured(info)) {
              finish();
              return;
            }
            setPhase('ready');
          } catch (error) {
            if (!alive.current) return;
            setPhase('error');
            setDetail(errorDetail(error));
          }
        })();
        return () => { alive.current = false; };
      }, [api, finish, retry]);

      const save = async (event) => {
        event.preventDefault();
        if (busy) return;
        const candidate = secret.trim();
        if (!candidate) {
          setNotice({ kind: 'error', text: t('emptyKey') });
          return;
        }
        setBusy('save');
        setNotice(null);
        try {
          const response = await api.set(candidate);
          if (!response?.ok) {
            setNotice({
              kind: 'error',
              text: `${t('saveFailed')} · ${errorDetail(response?.error, candidate) || t('unknownError')}`,
            });
            return;
          }
          setSecret('');
          finish();
        } catch (error) {
          setNotice({
            kind: 'error',
            text: `${t('saveFailed')} · ${errorDetail(error, candidate) || t('unknownError')}`,
          });
        } finally {
          if (alive.current) setBusy(null);
        }
      };

      if (phase === 'loading') {
        return h('span', { role: 'status', 'aria-live': 'polite', style: { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' } }, t('checking'));
      }
      if (phase === 'error') {
        return h(GuideDialog, {
          t, titleId: 'wxmp-onboarding-error-title', dialogRef,
          onKeyDown: (event) => { if (event.key === 'Escape') skip(); },
        },
          h('h2', { id: 'wxmp-onboarding-error-title', style: styles.dialogTitle }, t('onboardingTitle')),
          h('p', { role: 'alert', style: { ...styles.notice, ...styles.noticError } }, `${t('readFailed')} · ${detail || t('unknownError')}`),
          h('div', { style: styles.dialogActions },
            h('button', { type: 'button', style: { ...styles.button, ...styles.secondary }, onClick: () => { setRetry(n => n + 1); } }, t('onboardingRetry')),
            h('button', { type: 'button', style: { ...styles.button, ...styles.primary }, onClick: skip }, t('onboardingLater')),
          ),
        )
      }

      return h(GuideDialog, {
        t, titleId: 'wxmp-onboarding-title', dialogRef,
        onKeyDown: (event) => { if (event.key === 'Escape') skip(); },
      },
        h('h2', { id: 'wxmp-onboarding-title', style: styles.dialogTitle }, t('onboardingTitle')),
        h('p', { style: styles.dialogLead }, t('onboardingIntro')),
        h(GuideSteps, { t }),
        h('form', { style: { ...styles.form, marginTop: '2px' }, onSubmit: save, noValidate: true, 'aria-busy': busy === 'save' },
          h('label', { htmlFor: 'wxmp-onboarding-api-key', style: styles.label }, t('onboardingKeyLabel')),
          h('div', { style: styles.guideForm },
            h('input', {
              id: 'wxmp-onboarding-api-key', name: 'wxmp-onboarding-api-key', type: 'password',
              style: styles.guideInput,
              autoComplete: 'new-password', spellCheck: false, autoCapitalize: 'off', autoCorrect: 'off',
              placeholder: t('keyPlaceholderEmpty'),
              value: secret, disabled: busy === 'save', required: true, maxLength: 4096,
              'aria-describedby': 'wxmp-onboarding-key-note',
              onChange: (event) => { setSecret(event.target.value); },
            }),
            h('button', {
              type: 'submit',
              style: { ...styles.button, ...styles.primary, ...(busy === 'save' ? styles.disabled : {}) },
              disabled: busy === 'save', 'aria-busy': busy === 'save',
            }, busy === 'save' ? t('saving') : t('save')),
          ),
          h('p', { id: 'wxmp-onboarding-key-note', style: styles.hint }, t('keyNote')),
        ),
        notice
          ? h('p', {
            role: notice.kind === 'error' ? 'alert' : 'status',
            style: { ...styles.notice, ...(notice.kind === 'error' ? styles.noticError : styles.noticeSuccess) },
          }, notice.text)
          : null,
        h('div', { style: styles.dialogActions },
          h('p', { style: styles.guidePrivacy }, t('privacy')),
          h('button', { type: 'button', style: { ...styles.button, ...styles.secondary }, disabled: busy === 'save', onClick: skip }, t('onboardingLater')),
        ),
      );
    }

    function ActivationGuide({ t, api, onDismiss, onOpenDetails, openSettings }) {
      const [phase, setPhase] = useState('loading');
      const alive = useRef(true);
      const dismissed = useRef(false);
      const dialogRef = useRef(null);

      const dismiss = useCallback(() => {
        if (dismissed.current) return;
        dismissed.current = true;
        onDismiss?.();
      }, [onDismiss]);

      useEffect(() => {
        alive.current = true;
        (async () => {
          try {
            const response = await api.describe();
            if (!alive.current) return;
            if (!response?.ok) { setPhase('ready'); return; }
            const info = response.value?.[CREDENTIAL_REF];
            if (isConfigured(info)) { dismiss(); return; }
            setPhase('ready');
          } catch {
            if (alive.current) setPhase('ready');
          }
        })();
        return () => { alive.current = false; };
      }, [api, dismiss]);

      if (phase !== 'ready') return null;

      const goSettings = () => {
        dismiss();
        const opened = typeof openSettings === 'function' ? openSettings() === true : false;
        if (!opened) onOpenDetails?.();
      };

      return h(GuideDialog, {
        t, titleId: 'wxmp-activation-title', dialogRef,
        onKeyDown: (event) => { if (event.key === 'Escape') dismiss(); },
      },
        h('h2', { id: 'wxmp-activation-title', style: styles.dialogTitle }, t('onboardingTitle')),
        h('p', { style: styles.dialogLead }, t('onboardingIntro')),
        h(GuideSteps, { t }),
        h('div', { style: styles.dialogActions },
          h('p', { style: styles.guidePrivacy }, t('privacy')),
          h('div', { style: styles.confirmButtons },
            h('button', { type: 'button', style: { ...styles.button, ...styles.secondary }, onClick: dismiss }, t('onboardingLater')),
            h('button', { type: 'button', style: { ...styles.button, ...styles.primary }, onClick: goSettings }, t('onboardingSettings')),
          ),
        ),
      );
    }

    const inject = ['slots', 'locale', 'remote', 'remote:credentials'];
    const name = 'wxmp-publisher';

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, messages), 'wxmp-publisher: copy dictionaries');
      const t = ctx.locale.bind(NS);
      const api = {
        describe: () => ctx.remote.credentials.describe([CREDENTIAL_REF]),
        set: (value) => ctx.remote.credentials.set(CREDENTIAL_REF, value),
        unset: () => ctx.remote.credentials.unset(CREDENTIAL_REF),
        watch: (listener) => {
          const offCredential = ctx.remote.$on('credentials/reference-updated', (ref) => {
            if (ref === undefined || ref === CREDENTIAL_REF) listener();
          });
          const offConnection = ctx.on('connection/reset', () => { listener(); });
          return () => { offCredential(); offConnection(); };
        },
      };
      ctx.slots.inject('settings.section', () => ctx.slots.register({
        name: 'settings.section',
        id: 'wxmp-publisher',
        order: 35,
        label: () => t('nav'),
        inject: () => ({ t, api }),
      }, WeChatPublisherSettings));
      ctx.slots.inject('settings.onboarding', () => ctx.slots.register({
        name: 'settings.onboarding',
        id: 'wxmp-publisher',
        order: 50,
        inject: () => ({ t, api }),
      }, OnboardingGuide));
      const openSettings = () => {
        try {
          const navigation = ctx.get?.('settingsNavigation');
          if (navigation && typeof navigation.open === 'function') {
            navigation.open({ section: 'wxmp-publisher' });
            return true;
          }
        } catch {
          // The settings navigation service is optional; the activation dialog falls back to bundle details.
        }
        return false;
      };
      ctx.slots.inject('plugins.bundle.activation', () => ctx.slots.register({
        name: 'plugins.bundle.activation',
        key: PACKAGE,
        inject: () => ({ t, api, openSettings }),
      }, ActivationGuide));
    }

    exports.name = name;
    exports.inject = inject;
    exports.apply = apply;
    exports.__internal = { PACKAGE, NS, CREDENTIAL_REF, messages, isConfigured, errorDetail, WeChatPublisherSettings, OnboardingGuide, ActivationGuide };
    return module.exports;
  },
});
