# 發佈指令(你來按,我碰不到你的 npm token)

## 一次性:建立 scope
```bash
npm login                          # 用你的 npm 帳號
npm org create sic-vj              # 或改用不帶 scope 的名稱(見下)
```
> registry 實查(2026-07-26):`sic-vj`、`sic-js`、`@sic-vj/core` **皆為 404 可用**。
> 若 scope 建立受阻,把 package.json 的 name 改成 `sic-vj-core` / `sic-vj-react` 即可。

## 發佈
```bash
cd packages/core  && npm publish --access public
cd ../react       && npm publish --access public
# governance 不發佈(private:true,商業層)
```

## 發佈前檢查
```bash
npm test                      # 錨點 12/12 必須全過
npm pack --dry-run            # 確認 files 白名單(src + index.d.ts + README + LICENSE)
```

## GitHub
```bash
git init && git add -A
git commit -m "feat: SIC-VJ v0.1.0 — governed visual protocol (core + react)"
gh repo create Endwar116/sic-vj --public --source=. --push
```

## 版本策略
- `0.1.x` — API 可能變動,誠實標 pre-1.0
- 三個套件統一走 BSL 1.1(個人/非商業免費，商業需授權)；governance 額外設 private:true 不發布 npm
