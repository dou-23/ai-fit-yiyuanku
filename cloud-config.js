// 衣元库云端配置：填入 Supabase 项目的 Project URL 与 anon public key 后即启用云端账号与同步。
// anon key 是公开的客户端密钥，数据安全由数据库行级安全（RLS）策略保证。
// apiBase：留空表示前端与后端同源部署；前端托管在其他域名（如 GitHub Pages）时，
// 填写后端站点完整地址（如 "https://xxx.traesite.cn"），/api/* 请求会自动转发过去。
window.YIYUANKU_CLOUD = {
  url: "https://ddbvubumpvpbmornaaqo.supabase.co",
  anonKey: "sb_publishable_Rre3Db7rUCLF0_zzb2sL-g_BE17j4qx",
  apiBase: "https://37mtge7v22i6sv67xx4.traesite.cn"
};
