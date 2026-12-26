import { Download, FileCode, Layers, Package } from 'lucide-react';
import { ABILITIES } from '../data/abilities';

interface InstallGuideProps {
  onDownloadAddon: () => void;
  onDownloadBp: () => void;
  onDownloadRp: () => void;
}

export function InstallGuide({
  onDownloadAddon,
  onDownloadBp,
  onDownloadRp,
}: InstallGuideProps) {
  return (
    <div className="mx-auto w-full max-w-[1060px] px-6 py-8">
      <div className="border-b border-white/10 pb-5">
        <h2 className="text-xl font-bold text-slate-100">
          ダウンロード・導入・役職タグ管理ガイド
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          タグを付けるだけで専用武器・スキル・ウルトが自動配布され、HP増加とクールタイム表示が自動で有効になります。
        </p>
      </div>

      {/* Download Options */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121721] p-5">
          <div>
            <Package className="h-5 w-5 text-orange-400" />
            <h3 className="mt-3 text-base font-bold text-slate-100">
              一括パック (.mcaddon)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              ビヘイビアーパックとリソースパック（3Dモデル・武器・テクスチャ）をまとめたおすすめ形式です。開くだけで両方まとめて導入されます。
            </p>
          </div>
          <button
            type="button"
            onClick={onDownloadAddon}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-orange-500"
          >
            <Download className="h-3.5 w-3.5" />
            .mcaddon をダウンロード
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121721] p-5">
          <div>
            <FileCode className="h-5 w-5 text-sky-400" />
            <h3 className="mt-3 text-base font-bold text-slate-100">
              アドオン本体 (.mcpack)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              日本語コメント付きの scripts/main.js（役職tag管理・画面揺れ＆鈍足・OBB判定）、専用武器{ABILITIES.length}種、技巻物{ABILITIES.length * 2}種を含むBP単体です。
            </p>
          </div>
          <button
            type="button"
            onClick={onDownloadBp}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:bg-white/10"
          >
            <Download className="h-3.5 w-3.5" />
            BP .mcpack をダウンロード
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#121721] p-5">
          <div>
            <Layers className="h-5 w-5 text-teal-400" />
            <h3 className="mt-3 text-base font-bold text-slate-100">
              テクスチャ＆3D (.mcpack)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {ABILITIES.length}属性の3Dモデル(.geo.json)、滑らかなアニメ、64×64テクスチャ、専用武器{ABILITIES.length}種＆巻物{ABILITIES.length * 2}種の16×16アイコン入りRP単体です。
            </p>
          </div>
          <button
            type="button"
            onClick={onDownloadRp}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:bg-white/10"
          >
            <Download className="h-3.5 w-3.5" />
            RP .mcpack をダウンロード
          </button>
        </div>
      </div>

      {/* Step by step import */}
      <section className="mt-10 space-y-4">
        <h3 className="text-base font-bold text-slate-100">
          統合版への導入手順（3ステップ）
        </h3>
        <ol className="space-y-3 text-sm leading-relaxed text-slate-300">
          <li className="border-b border-white/10 pb-3">
            <span className="mr-2 font-mono text-xs text-slate-400">01.</span>
            ダウンロードした <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">ElementalCraft_PvP.mcaddon</code> をダブルクリック（スマホ・iPadは「共有 ＞ Minecraftで開く」）します。
          </li>
          <li className="border-b border-white/10 pb-3">
            <span className="mr-2 font-mono text-xs text-slate-400">02.</span>
            ワールド設定 ＞「ビヘイビアーパック」「リソースパック」で両方を有効にします。実験的機能（ホリデークリエイター機能等）は基本不要です（古いバージョンで動かない場合のみ <strong className="text-slate-100">ベータ API</strong> をオンにしてください）。
          </li>
          <li className="pb-1">
            <span className="mr-2 font-mono text-xs text-slate-400">03.</span>
            チャット欄に <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">/tag @s add fire</code>（または <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">/function role_fire</code>）を入力すると、武器・スキル・ウルトの自動配布とHP増加、画面下のクールタイム常時表示が自動で始まります。
          </li>
        </ol>
      </section>

      {/* Tag Role Table */}
      <section className="mt-10">
        <h3 className="text-base font-bold text-slate-100">
          役職タグ・専用武器・HP増加一覧
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-[#121721]">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="px-4 py-3 font-medium">属性</th>
                <th className="px-4 py-3 font-medium">付与コマンド (tag)</th>
                <th className="px-4 py-3 font-medium">自動配布される専用武器</th>
                <th className="px-4 py-3 font-medium">増加HP</th>
                <th className="px-4 py-3 font-medium">通常 / ウルト</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {ABILITIES.map((ab) => (
                <tr key={ab.id}>
                  <td className="px-4 py-3 font-semibold whitespace-nowrap" style={{ color: ab.accentHex }}>
                    {ab.styleJa}・{ab.nameJa}
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] whitespace-nowrap">
                    <div>/tag @s add {ab.roleTag}</div>
                    <div className="text-slate-400">/function role_{ab.roleTag}</div>
                  </td>
                  <td className="px-4 py-3 text-[11px]">
                    <div className="font-semibold text-slate-100">
                      {ab.weapon.nameJa}（{ab.weapon.attackDamage} dmg）
                    </div>
                    <div className="text-slate-400">{ab.weapon.summaryJa}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] whitespace-nowrap text-emerald-300">
                    +{ab.bonusHpHearts * 2} HP（+{ab.bonusHpHearts}♥）
                  </td>
                  <td className="px-4 py-3 text-[11px] whitespace-nowrap">
                    <div>
                      <span className="font-medium text-slate-100">{ab.skill.nameJa}</span>
                      <span className="ml-1.5 text-slate-400">（{ab.skill.mechanicLabelJa}）</span>
                    </div>
                    <div className="mt-0.5">
                      <span className="text-slate-300">{ab.ult.nameJa}</span>
                      <span className="ml-1.5 text-slate-500">（{ab.ult.mechanicLabelJa}）</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Coins, Gacha & Kill Rank Progression */}
      <section className="mt-10 rounded-xl border border-white/10 bg-[#121721] p-6">
        <h3 className="text-base font-bold text-slate-100">
          コイン・ガチャ（属性解放＆強化パッシブ）・キル数ランク演出
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
          基本5属性（火・水・土・風・雷）は最初から使え、追加5属性（溶岩・鋼鉄・血潮・砂塵・翠蔦）と育成パッシブ（最大Lv4）はコインガチャで解放できます。属性を解放すると <code className="font-mono text-amber-200">tag名_a</code>（例: <code className="font-mono text-amber-200">magma_a</code>）が自動付与されます。見た目・称号・キル演出は累計キル数のランクで自動解放されます。
        </p>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-black/20 p-4 text-xs leading-relaxed text-slate-300">
            <div className="font-semibold text-amber-300">コマンド一覧（スコアボード永続保存）</div>
            <ul className="mt-2 space-y-1.5 font-mono text-[11px]">
              <li><span className="text-slate-100">/function gacha_menu</span> <span className="text-slate-400">— ガチャ＆管理UIを開く</span></li>
              <li><span className="text-slate-100">/function gacha</span> <span className="text-slate-400">— 1回ガチャ（300コイン）</span></li>
              <li><span className="text-slate-100">/function gacha_10</span> <span className="text-slate-400">— 10連ガチャ（2900コイン）</span></li>
              <li><span className="text-slate-100">/function profile</span> <span className="text-slate-400">— コイン・ランク・天井確認</span></li>
              <li><span className="text-slate-100">/function passive_next</span> <span className="text-slate-400">— パッシブ切替装備</span></li>
              <li><span className="text-slate-100">/function cosmetic_next</span> <span className="text-slate-400">— キル演出切替</span></li>
              <li><span className="text-slate-100">/function coins_add</span> <span className="text-slate-400">— テスト用 +500 コイン</span></li>
              <li><span className="text-slate-100">/function unlock_all</span> <span className="text-slate-400">— テスト用 追加5属性全解放</span></li>
            </ul>
            <p className="mt-2 text-[11px] text-slate-400">
              ※ <code className="font-mono text-amber-200">elemental:gacha_scroll</code>（元素ガチャの巻物）を右クリックすると、1回/10連ガチャ・パッシブ装備/解除・解放属性の確認・キル演出切替の専用UIが開きます。
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-black/20 p-4 text-xs leading-relaxed text-slate-300">
            <div className="font-semibold text-sky-300">累計キル数ランク＆見た目解放</div>
            <ul className="mt-2 space-y-1.5 text-[11px]">
              <li>・<strong>0キル（見習い）：</strong> ハート演出</li>
              <li>・<strong>3キル（挑戦者）：</strong> 炎花キル演出</li>
              <li>・<strong>8キル（熟練者）：</strong> 蒼雷スパーク ＋ 水沫オーラ</li>
              <li>・<strong>15キル（精鋭）：</strong> 翠閃キル演出 ＋ 火花オーラ</li>
              <li>・<strong>25キル（達人）：</strong> 黄金トーテム ＋ 紫電オーラ</li>
              <li>・<strong>40キル（覇王）：</strong> 覇王の光嵐 ＋ 王冠の炎オーラ</li>
            </ul>
            <p className="mt-2 text-[11px] text-slate-400">
              ※ 天井は20回でSSR確定。撃破+100・賞金首討伐+150・5コンボ+20・善戦+25コイン。
            </p>
          </div>
        </div>
      </section>

      {/* Modding Tips */}
      <section className="mt-10 rounded-xl border border-white/10 bg-[#121721] p-6">
        <h3 className="text-base font-bold text-slate-100">
          改造のコツ
        </h3>
        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300">
          <li>
            ・<strong>役職のHP・武器・追加効果を変える：</strong> <code className="font-mono text-slate-100">scripts/main.js</code> 先頭の <code className="font-mono text-slate-100">ROLE_CONFIG</code> を書き換えるだけです。
          </li>
          <li>
            ・<strong>画面揺れ・自分への鈍足・威力を変える：</strong> 同じファイルの <code className="font-mono text-slate-100">ABILITY_CONFIG</code> で <code className="font-mono text-slate-100">selfShakeIntensity</code> や <code className="font-mono text-slate-100">selfSlowDurationSec</code> を調整できます。
          </li>
          <li>
            ・<strong>別の役職へ切り替える：</strong> <code className="font-mono text-slate-100">/function role_water</code> のように実行すると、古い武器と巻物を自動回収してから新しい装備とHPを付与します。
          </li>
        </ul>
      </section>
    </div>
  );
}
