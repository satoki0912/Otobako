// おとばこ ことば(日本語・English・한국어)
self.OTOBACO_I18N_VER = '4.6.0';
const I18N = {
ja: {
  'link.dest': '行先を決める',
  'link.destD': '受け取った曲を入れる分類を選んでください。',
  'link.destNew': '＋ 新しい分類を作る…',
  'link.destNewQ': '新しい分類の名前',
  'link.toDest': ' → 「{c}」に入れました',
  'link.choose': 'スマホから受け取る',
  'link.wifi': 'Wi-Fiでつないで受け取る',
  'link.wifiD': '速い。スマホとChromebookを同じWi-Fi(テザリング)につなぎます。',
  'link.opt': '受け取りを始める',
  'link.optD': 'QRを出してカメラを起動します。スマホに出る色のマス目を読み取るので、Wi-Fiもネットも要りません。',
  'err.generic': '予期しないエラーが起きました。データは保たれています。続く場合は設定の「診断」を確認してください。',
  'db.blocked': '別のタブでおとばこが開いています。そのタブを閉じてください。',
  'imp.stop': '中止',
  'imp.now': '取り込み中 {n} / {m}',
  'imp.empty': 'ファイルが空です',
  'imp.verify': '保存後の確認に失敗しました',
  'imp.quota': '保存容量が足りません',
  'imp.sameName': '同じ名前で内容の違う曲があります(別の曲として登録)',
  'imp.unreadable': '再生時間を読み取れませんでした(壊れている可能性があります)',
  'imp.cancelled': '取り込みを中止しました。',
  'imp.failedN': ' / 失敗 {n} 件',
  'imp.report': '取り込みの結果',
  'imp.summary': '追加 {a} 件 / 重複で除外 {b} 件 / 失敗 {c} 件',
  'imp.failedH': '失敗したファイル',
  'imp.warnH': '確認が必要なファイル',
  'op.import': '曲を取り込み({n}件)',
  'store.low': '保存容量の残りが少なくなっています。不要な曲を整理するか、バックアップを取ってください。',
  'store.lowShort': '残り少',
  'catBack': '分類の一覧にもどる',
  'catCleared': '{n}曲を未分類にしました',
  'catRemoved': '{n}曲から分類「{c}」を外しました',
  'delPlaying': '再生中の曲が含まれています。削除すると再生が止まります。',
  'op.delSongs': '曲を削除({n}件)',
  'op.prog': '{p}に切り替え',
  'op.round': '{n}巡目({p})',
  'op.next': '次へ',
  'op.prev': '前へ',
  'op.play': '再生',
  'op.pause': '一時停止',
  'cd.msg': '{n}',
  'op.cd': 'カウントダウン開始({n}秒)',
  'op.cdCancel': 'カウントダウンを取り消し',
  'cd.cancelled': '再生開始を取り消しました',
  'op.stop': '緊急停止',
  'prac.stopped': '停止しました',
  'pw.paused': '再生が止まりました。もう一度再生しますか?',
  'pw.dev': '音の出力先が変わりました。',
  'pw.resume': '再生する',
  'prac.locked': '練習運営モード中は編集できません(設定でロックを切れます)',
  'prac.needPl': '曲の入ったプレイリストを選んでください',
  'op.pracStart': '練習運営モード開始({p})',
  'op.pracEnd': '練習運営モード終了',
  'prac.title': '練習運営モード',
  'prac.btnT': '練習運営モード(大きな表示)',
  'prac.chip': '練習中',
  'prac.endAt': '終了予定',
  'prac.elapsed': '経過',
  'prac.min2': '小さくする',
  'prac.exit': '終了',
  'prac.endQ': '練習運営モードを終了しますか?(再生は止まりません)',
  'prac.ended': '練習運営モードを終了しました({m}分)',
  'prac.now': 'いま',
  'prac.next': 'つぎ',
  'prac.prev': '前へ',
  'prac.nextB': '次へ',
  'prac.stop': '緊急停止',
  'prac.undo': '直前の操作をもどす',
  'prac.undone': 'もどしました',
  'prac.noUndo': 'もどせる操作がありません',
  'prac.log': '操作の履歴',
  'op.undo': '直前の操作をもどした',
  'prac.again': 'もう一度押す',
  'prac.rest': '残り {r}',
  'prac.total': '全体 {r}',
  'prac.cycle': '{n}番目まで巡回(全{m}件)',
  'prac.gap': '曲間 {g}',
  'prac.autoOn': '自動連続再生 オン',
  'prac.autoOff': '自動連続再生 オフ',
  'prac.shuffleOn': 'シャッフル中',
  'prac.notYet': 'まだ再生していません',
  'prac.pressPlay': '再生ボタンで開始',
  'prac.cancelCd': '取り消し',
  'prac.pause': '一時停止',
  'prac.play': '再生',
  'prac.start': '練習運営モード',
  'prac.start.d': '貸切練習などで、遠くからでも見える大きな表示で運営します。誤操作を防ぐため編集はロックされます。',
  'prac.go': '開始する',
  'prac.show': '画面にもどる',
  'prac.hist': '最近の練習',
  'prac.min': '{n}分',
  'prac.ops': '操作 {n} 回',
  'diag.loading': '調べています…',
  'set.cdSec': '秒数',
  'diag.ver': 'バージョン',
  'diag.schema': 'データ形式',
  'diag.browser': 'ブラウザ',
  'diag.storage': '保存容量',
  'diag.storageV': '使用 {u}MB / 上限 {q}MB / 空き {f}MB',
  'diag.persist': 'データの保護',
  'diag.yes': '固定済み',
  'diag.no': '未固定(ブラウザが消す可能性)',
  'diag.db': 'データベース',
  'diag.open': '接続中',
  'diag.closed': '未接続',
  'diag.counts': '件数',
  'diag.integ': 'データの整合性',
  'diag.ok': '問題なし',
  'diag.integBad': '音声なしの曲 {a} / 孤立した音声 {b} / 参照切れ {c}',
  'diag.sw': 'オフライン対応',
  'diag.swOn': '有効',
  'diag.swOff': '未適用(再読み込みで有効になります)',
  'diag.swNo': '非対応',
  'diag.offline': 'オフライン用ファイル',
  'diag.offlineBad': '不足: {x}',
  'diag.audio': '音声出力',
  'diag.outputs': '出力先 {n} 件',
  'diag.lastbk': '最後のバックアップ',
  'diag.conv': '変換機能',
  'diag.errors': '最近のエラー',
  'diag.noErr': '記録されたエラーはありません。',
  'diag.rerun': '再点検',
  'diag.repair': 'データを修復',
  'diag.export': '診断情報を書き出す',
  'diag.clear': 'エラー記録を消す',
  'diag.rebuild': 'オフライン用ファイルを再取得',
  'diag.privacy': '診断情報に曲名・ファイル名・音声は含まれません。',
  'diag.exported': '書き出しました',
  'diag.repairQ': '音声のない曲の登録、孤立した音声、存在しない曲への参照を整理します。曲そのものは消えません。実行しますか?',
  'diag.repaired': '修復しました(孤立 {a} / スケーター {b} / プレイリスト {c})',
  'diag.needNet': 'ネットにつないでから実行してください',
  'diag.rebuildQ': 'オフライン用ファイルを消して取り直します。曲のデータは消えません。',
  'bk.never': 'まだバックアップしていません',
  'bk.last': '最後のバックアップ: {d}({n}日前)',
  'bk.sum2': '曲 {a} / スケーター {b} / プレイリスト {c} / 約 {d}',
  'bk.check': 'ファイルを検査',
  'bk.cancel': '中止',
  'bk.v.layout': 'ファイルの構造が正しくありません',
  'bk.v.dup': '同じ音声が重複しています',
  'bk.v.total': 'ファイルの大きさが一致しません(途中で切れている可能性)',
  'bk.v.noFile': '音声が含まれていない曲が {n} 件あります',
  'bk.v.hash': '内容が壊れている音声が {n} 件あります',
  'bk.verifying': '検査中 {n} / {m}',
  'bk.invalid': 'このファイルは使えません: {x}',
  'bk.valid': '問題ありません(曲 {a} / スケーター {b} / プレイリスト {c})。いまのデータは変更していません。',
  'bk.cancelled': '中止しました。いまのデータは変更していません。',
  'bk.newer': 'このファイルは新しい版のおとばこで作られています。アプリを更新してください。',
  'bk.confirm2': '{date} のバックアップ(曲 {a} / スケーター {b} / プレイリスト {c})で置き換えます。\n\nいまのデータ(曲 {A} / スケーター {B} / プレイリスト {C})は消えます。',
  'bk.autoNote': '復元の前に、いまのデータを自動でバックアップします(ダウンロードされます)。',
  'bk.autoMaking': '復元前のバックアップを作っています…',
  'bk.autoFail': '復元前のバックアップに失敗しました。復元は行っていません。',
  'bk.writing': '書き込み中…',
  'bk.failSafe': '復元できませんでした。元のデータは変更されていません。({e})',
  'bk.done2': '復元しました。件数が一致しました(曲 {b} / スケーター {d} / プレイリスト {f})。',
  'bk.doneDiff': '復元しました。ただしファイルの内容と件数が違います(曲 {a}→{b} / スケーター {c}→{d} / プレイリスト {e}→{f})。',
  'bk.remind': '{n}日バックアップしていません。設定からバックアップを取れます。',
  'cv.tooBig': '大きすぎるため変換できません(400MBまで)',
  'cv.sizes': '({a} → {b})',
  'cv.cancelled': '中止 {n} 件(元のファイルはそのまま)',
  'net.off': 'オフライン',
  'net.offT': 'ネットにつながっていません。再生や編集はそのまま使えます。',
  'ver.mixed': '古いファイルが混ざっています。ページを再読み込みしても直らない場合は、設定の診断から「オフライン用ファイルを再取得」を行ってください。',
  'integ.warn': 'データに不整合が {n} 件あります。設定の「診断」で修復できます。',
  'upd.msg': '新しい版があります。',
  'upd.now': '今すぐ更新',
  'upd.later': 'あとで',
  'upd.confirmPlaying': '再生中または練習中です。更新すると再生が止まります。更新しますか?',
  'sw.prepFail': 'オフライン用の準備が完了していません。ネットにつないだ状態で再読み込みしてください。',
  'setCatT': '選んだ曲に分類を追加します(複数の分類に入れられます)',
  'unsetCat': '分類を外す',
  'unsetCatT': '入力した分類を、選んだ曲から外します(どこにも属さなければ未分類)',
  'act.stop': '緊急停止',
  'cat.prac': '練習運営',
  'cat.diag': '診断',
  'set.yomiOn': 'スケーターのよみがな欄',
  'set.yomiOn.d': 'オフでも、入力済みのよみがなは並び替えに使われます。',
  'set.cdOn': '再生前のカウントダウン',
  'set.cdOn.d': '再生ボタンで止まった状態から始めるときだけ働きます。自動で次へ進むときや曲切りには働きません。',
  'set.cdSec.d': '',
  'set.catView': 'ライブラリの分類の見せ方',
  'set.catView.d': 'リスト、またはフォルダのアイコンを並べて表示します。',
  'set.catIcon': 'フォルダアイコンの大きさ',
  'set.catIcon.d': '',
  'set.pracLock': '練習運営モード中は編集をロック',
  'set.pracLock.d': '曲やプレイリストの変更、削除、取り込み、復元を防ぎます。',
  'set.pracConfirm': '練習運営モードで2回押して確認',
  'set.pracConfirm.d': '次へ・前へ・FP/SP切り替えを誤って押してもすぐには動きません。',
  'set.bkAuto': '復元前に自動でバックアップ',
  'set.bkAuto.d': '復元で失敗や間違いがあっても、元のデータに戻せます。',
  'set.bkRemind': 'バックアップのお知らせ',
  'set.bkRemind.d': '最後のバックアップから指定の日数が過ぎると、起動時にお知らせします。',
  'set.updMode': 'アプリの更新',
  'set.updMode.d': '「確認する」は新しい版が来たときに知らせます。「自動」は再生や練習をしていないときだけ切り替えます。',
  'opt.cdSec.3': '3秒',
  'opt.cdSec.5': '5秒',
  'opt.cdSec.10': '10秒',
  'opt.catView.list': 'リスト',
  'opt.catView.icon': 'アイコン',
  'opt.catIcon.s': '小',
  'opt.catIcon.m': '中',
  'opt.catIcon.l': '大',
  'opt.bkRemind.0': 'なし',
  'opt.bkRemind.7': '7日',
  'opt.bkRemind.14': '14日',
  'opt.bkRemind.30': '30日',
  'opt.updMode.ask': '確認する',
  'opt.updMode.auto': '自動',
  appName: 'おとばこ', songs: '曲', skaters: 'スケーター', library: 'ライブラリ', playlist: 'プレイリスト',
  searchSong: '曲名で検索', searchName: '名前で検索', ops: '操作', opsTitle: '取り込み・分類・追加などの操作を開く',
  addToList: 'リストへ追加', add: '追加', clearSel: '選択解除', importFiles: 'ファイルを取り込む', importFilesT: '音声ファイルを選んで取り込む(Googleドライブ・USBメモリも可)',
  importDir: 'フォルダごと', importDirT: 'フォルダごと取り込む(フォルダ名が分類になります)', foldAll: '分類を開閉', foldT: '分類をすべて閉じる/開く',
  selectAll: 'すべて選択', selectAllShown: '表示中をすべて選択', all: 'すべて', allBtn: '全部', catName: '分類名', setCat: '分類する', addToPlTitle: 'プレイリストへ追加',
  delSelT: '選択した曲を削除', skNew: 'スケーター登録', addSkToPlT: '選んだスケーターをプレイリストへ', helpT: '使い方(チュートリアル)', settings: '設定',
  libOpenT: 'ライブラリを開く/閉じる', choosePl: 'プレイリストを選ぶ', new: '新規', newPlT: '新しいプレイリスト', rename: '名前変更', delPlT: 'プレイリストを削除',
  playFromTop: '最初から再生', progT: 'この巡でスケーターに流す曲', roundT: '最後まで流れて先頭に戻るたびに FP と SP が入れ替わります。SP未登録の人は FP を流します。',
  details: '詳細', detT: '巡回範囲や合計時間の設定を開く', roundReset: '1巡目へ戻す', cycleFrom: '巡回 1〜', cycleTo: '番目', uptoFrom: '1番目から', uptoTo: '番目までの合計',
  editTitle: '曲名を編集', shuffle: 'シャッフル', prevT: '前へ', playPause: '再生/一時停止', nextT: '次へ(スキップ)', gap: '曲間', gapT: '曲が終わってから次を流すまでの秒数',
  limit: '曲切り', limitT: '曲切り:この時間で曲を切って次の曲へ進みます(オフで最後まで流す)', volume: '音量', position: '再生位置', dropHere: 'ここに音声ファイルをドロップ',
  secN: '{n}秒', off: 'オフ', uncat: '未分類', noAudio: '音声ファイルが見つかりませんでした', saveFail: '保存できませんでした(空き容量を確認してください)',
  imported: '{n}曲を取り込みました', importedSkip: '({n}曲は取り込み済み)', renamed: '曲名を「{v}」にしました',
  scanRunning: '無音を確認中…(残り{n}曲)', scanFound: '無音が見つかった曲:{n}曲',
  silMsg: '曲の頭に {h}秒、最後に {e}秒 の無音があります。', silAsk: '再生するときに無音を飛ばしますか?(元のファイルは変わりません)', silNowCut: '今は無音を飛ばして再生しています。',
  silCut: '無音を飛ばす', silKeep: 'そのまま流す', silCutDone: '無音を飛ばして再生します', silKeepDone: '無音もそのまま流します',
  silCutting: '無音を飛ばして再生中(押すと変更)', silCutShort: '無音カット', silKept: '無音はそのまま(押すと変更)', silFoundT: '無音があります(押して選ぶ)', silShort: '無音 {s}秒',
  trackVolT: 'この曲の音量', reset: 'リセット', allCats: 'すべての分類({n})', countSongs: '{n}曲・{d}', noMatchSong: '該当する曲がありません',
  emptyLib: 'ライブラリ右上の「操作」→「ファイルを取り込む」から音声ファイルを選んでください。<br>選ぶ画面の左側から Google ドライブ・マイファイル・USBメモリを開けます。<br>使い方は左下の ? ボタンで見られます。',
  selCat: 'この分類をすべて選択', select: '選択', unplayable: '再生不可?', playThis: 'この曲を再生', selSongs: '{n}曲を選択中', selSk: '{n}人を選択中',
  needSelSong: '先に曲を選択してください', needCat: '分類名を入力してください', catSet: '{n}曲を「{c}」に分類しました', plDefault: 'プレイリスト{n}',
  addedTo: '「{p}」に{x}を追加しました', nSongs: '{n}曲', delSongsQ: '選択した{n}曲をアプリから削除します。元のファイルは消えません。よろしいですか?',
  allClubs: 'すべてのクラブ({n}人)', nPeople: '{n}人', noClub: 'クラブ未登録', notSet: '未設定', none: 'なし', close: '閉じる', skEdit: '曲の登録・編集',
  name: '名前', club: 'クラブチーム', clubEx: '例:○○FSC', setFP: 'この曲をFPにする', setSP: 'この曲をSPにする', removeFromSk: 'このスケーターから外す',
  skNoSongs: 'まだ曲がありません。下から追加してください。', addSong: '＋ 曲を追加…', delSk: 'スケーターを削除', noMatchSk: '該当するスケーターがいません',
  emptySk: 'ライブラリ右上の「操作」→「スケーター登録」で名前を登録し、曲を割り当ててください。<br>FP(と必要ならSP)を決めておくと、プレイリストで自動で切り替わります。',
  skDefault: 'スケーター{n}', needSelSk: '先にスケーターを選択してください', delSkQ: '「{n}」を削除しますか?(曲そのものは残ります)', skSongAdded: '{n}に「{s}」を追加しました',
  newPlQ: '新しいプレイリストの名前', renPlQ: 'プレイリストの名前', delPlQ: '「{n}」を削除しますか?(曲とスケーターはライブラリに残ります)',
  progSet: 'この巡はスケーターの{p}を流します', cycleSet: '1〜{n}番目を巡回します', cycleAll: '全部を巡回します', roundResetDone: '1巡目(FP)に戻しました',
  roundNext: '第{n}巡:スケーターは{p}を流します', deletedSk: '(削除されたスケーター)', noSong: '曲なし', noSongReg: '曲が登録されていません', deletedSong: '(削除された曲)',
  noPl: 'プレイリストがありません', roundN: '第{n}巡', emptyPl: 'ライブラリの「曲」や「スケーター」から追加してください', noPlYet: '「新規」でプレイリストを作るか、ライブラリから追加してください',
  allN: '全{n}', cycleLine: 'ここまでを巡回 ↑ ・ 下は巡回しません', dragTitle: 'ドラッグで並び替え', numTitle: 'ここまでの合計時間を表示', origLen: '元の長さ',
  cumTitle: '1番目からこの曲の終わりまで(曲間込み)', cum: '計 {d}', moveUp: '上へ', moveDown: '下へ', removeFromPl: 'プレイリストから外す',
  gapN: '曲間{g}', limitN: '曲切り{l}', including: '{x}を含む', oneRound: '1巡:{n}件・{d}', ofAll: '(全体{n}件)',
  nowRest: '{n}番目の終わりまで あと {r}・{w}{e}ごろ終了', ifPlay: '再生すると', sumPlaying: '{n}番目まで あと {r} → {e}ごろ終了',
  shuffleNoCalc: 'シャッフル中は残り時間を計算しません', shuffling: 'シャッフル中', fromTop: '今から最初から再生すると {e}ごろ{n}番目が終了',
  sumIdle: '{n}番目まで {d} ・ 今から流すと {e}ごろ終了', cycleShort: '(巡回1〜{n})',
  dragSame: '{n}番目(元の位置)', dragHere: 'ここに入ります → {n}番目', dragOrig: '元の位置', dragTo: '→ {n}番目へ', moved: '{a}番目 → {b}番目に移動しました',
  dropHere: 'ここに追加 → {n}番目', dropHint: 'プレイリストへドラッグ', andMore: 'ほか{n}件', quote: '「{x}」', addedAtN: '「{p}」の{n}番目に{x}を追加しました',
  pressPlay: '再生ボタンを押してください', nothingPlayable: '再生できる曲がありません', cantPlaySkip: '「{s}」を再生できないため次へ飛ばします',
  noDataSkip: '「{s}」のデータが見つからないため飛ばします', badFormat: '「{s}」はこの端末で再生できない形式のため飛ばします', recovered: '再生が途切れたので復帰しました',
  stuckRecovered: '止まっていたので復帰しました', noTrack: '曲が選ばれていません', npHint: 'ファイルを取り込んで、再生ボタンで再生', nextIn: '次へ {g}',
  skNoSongSkip: '{n} は曲が登録されていないため飛ばします', songMissingSkip: '曲が見つからないため飛ばします',
  endReached: '最後まで流しました。再生ボタンで次の巡を始めます', readyNext: '次の曲を用意しました。再生ボタンで始めます',
  rep0: 'リピートなし', rep1: '全体をリピート(巡を続ける)', rep2: '1曲リピート',
  nextLabel: '次', nextSoon: 'まもなく', manualStart: '再生ボタンで開始',
  sayFree: '{n}さん、フリー', sayShort: '{n}さん、ショート',
  pressKey: 'キーを押してください…', unset: '未設定', change: '変更', resetDefault: '初期設定に戻す',
  keysDesc: '「変更」を押してから、割り当てたいキーを押してください(Shift・Ctrl・Altとの組み合わせも可)。Esc で取り消し。',
  version: 'バージョン', tutorial: '使い方(チュートリアル)', tutorialD: '例を使って、すべての機能を順番に説明します。', open: '開く', storage: '保存領域',
  scanNow: '全曲をもう一度確認', speakNote: 'ネットにつながっていないと読み上げられないことがあります。', speakTest: '読み上げテスト', presets: 'おすすめ設定', beta: '試験版',
  storeUse: '使用 {u} / 空き {f}', notPersist: '・保存未固定', notPersistT: '保存が固定されていません。アプリとしてインストールすると、曲データが消されにくくなります。',
  updateReady: '新しい版があります。再生が終わったら、アプリを開き直してください', noStorage: 'このブラウザでは保存機能が使えません', toc: '目次', prev: '前へ', next: '次へ', finish: '終わる',
  'ex.songA': '曲A', 'ex.songB': '曲B', 'ex.songC': '曲C', 'ex.songD': '曲D', 'ex.skA': 'スケーターA', 'ex.skB': 'スケーターB', 'ex.clubA': 'クラブA', 'ex.clubB': 'クラブB',
  'cat.play': '再生', 'cat.tracks': '曲の調整', 'cat.sound': '音質', 'cat.skate': 'スケート', 'cat.display': '表示', 'cat.keys': 'キーボード', 'cat.lang': '言語', 'cat.about': '情報',
  "set.convQ": "MP3に変換するときの音質", "set.convQ.d": "WMA・AIFF など、そのままでは再生できない曲を MP3 に変換します。「高」は 256kbps(きれい)、「低」は 128kbps(容量が半分)。", "opt.convQ.hi": "高", "opt.convQ.lo": "低", "cv.row": "{k}→MP3に変換", "cv.rowT": "{k} はこのままでは再生できません。押すと MP3 に変換します", "cv.ask": "{k} の曲が {n} 曲あります。このままでは再生できません。\n\nMP3 に変換しますか?(音質:{q}。設定の「曲の調整」で変えられます)", "cv.later": "あとで変換するときは、曲の行の「→MP3に変換」を押してください。", "cv.noFF": "変換機能の準備がまだです。ネットにつながっているときにもう一度試してください。", "cv.fail": "変換できませんでした {s}{e}", "cv.failN": "{n} 曲は変換できませんでした({s})。コピー防止つきの曲か、ファイルが壊れている可能性があります。", "cv.done": "{n} 曲を MP3 に変換しました。", "cv.stop": "中止", "cv.prep": "変換機能を準備しています… {p}%", "cv.starting": "変換を始めています…", "cv.now": "MP3 に変換中 {n}/{m}", "cv.cantPlay": "「{s}」は {k} のため再生できません。曲の行の「→MP3に変換」で変換してください。", "cv.st.ready": "変換機能:準備OK(オフラインでも使えます)", "cv.st.loading": "変換機能:取り込み中… {p}%", "cv.st.error": "変換機能:取り込みに失敗しました", "cv.st.none": "変換機能:まだ準備していません(ネットにつながると自動で準備)", "cv.prepNow": "今すぐ準備", "cv.need": "変換が必要な曲:{n} 曲", "cv.needNone": "変換が必要な曲はありません", "cv.convAll": "まとめて変換({n})", "sort.l": "並び順", "sort.asc": "あ→ん", "sort.desc": "ん→あ", "sort.added": "追加順", "sort.asc.t": "50音順(あ→ん)に並べます", "sort.desc.t": "50音の逆順(ん→あ)に並べます", "sort.added.t": "取り込んだ順に並べます", "yomi": "よみがな(並び替え用・なくてもOK)", "yomiEx": "例:たなか はなこ", "link.btn": "近くのスマホから取り込む", "link.btn.t": "スマホの画面に出る色のマス目をカメラで読み取って、曲を受け取ります(Wi-Fi・ネット不要)", "link.noMod": "受け取り機能を読み込めませんでした。ネットにつながっているときに、一度開き直してください。", "link.done": "スマホから{n}曲を取り込みました。", "set.smartSort": "スマート並び替え", "set.smartSort.d": "オフ:頭文字だけで並べます(頭文字が同じ曲は追加順)。オン:頭文字が同じときは、違いが出てくるところまで見て並べます。数字も 2→10 の順になります。",
  "cat.backup": "バックアップと復元", "bk.exp": "書き出す(バックアップ)", "bk.exp.d": "曲(音声ファイルごと)・スケーター・プレイリスト・設定を、1つのファイルにまとめます。別の端末で「復元」すると、今とまったく同じ状態になります。", "bk.sum": "いまの中身:曲 {a}・スケーター {b}人・プレイリスト {c}", "bk.save": "ファイルに保存", "bk.share": "ほかの端末へ送る", "bk.shareNo": "この端末からは直接送れなかったので、ファイルとして保存しました。Google ドライブや LINE などで送ってください。", "bk.making": "ファイルを作っています…", "bk.saved": "{f}({d})を保存しました。ダウンロード フォルダにあります。", "bk.sent": "{f} を送りました。", "bk.imp": "復元する", "bk.imp.d": "書き出したファイル(.otobako)を読み込み、そのときと同じ状態に戻します。今この端末にある曲・スケーター・プレイリストはすべて置き換わります。", "bk.pick": "ファイルを選ぶ", "bk.bad": "おとばこのバックアップファイルではないか、ファイルが壊れています。", "bk.confirm": "{date} に作ったバックアップです。\n曲 {a}・スケーター {b}人・プレイリスト {c}\n\n今この端末のデータはすべて置き換わります。復元しますか?", "bk.restoring": "復元しています… {n}/{m} 曲", "bk.done": "復元しました。読み直します…", "bk.fail": "うまくいきませんでした:{e}", "bk.space": "空き容量が足りないかもしれません(必要なのは約 {d})。続けますか?", "bk.empty": "まだ書き出すデータがありません。", "bk.tip": "送り方の例:Chromebook ではファイルアプリから Google ドライブへ入れ、スマホでは「ファイルを選ぶ」から Google ドライブのファイルを選びます。",
  'set.autoNext': '自動で連続再生', 'set.autoNext.d': 'オフにすると、1曲終わるごとに止まり、次の曲を用意して待ちます。再生ボタンで次が始まります。',
  'set.fadeIn': 'フェードイン', 'set.fadeIn.d': '曲の始まりと再開のときに、音をだんだん大きくします。', 'set.fadeInSec': 'フェードインの長さ',
  'set.fadeOut': 'フェードアウト', 'set.fadeOut.d': '次へ・前へ・曲の切り替え・「曲切り」のときに(一時停止はすぐ止まります)、音をだんだん小さくしてから切り替えます。', 'set.fadeOutSec': 'フェードアウトの長さ',
  'set.seekSec': '矢印キーで飛ばす秒数', 'set.seekSec.d': '← → キーで戻す・進める秒数です。',
  'set.trackVol': '曲ごとの音量調整', 'set.trackVol.d': 'オンにすると、曲の行に「…」ボタンが出て、曲ごとに音量を ±12dB で調整できます。',
  'set.silence': '無音の検出と通知', 'set.silence.d': '曲の頭や最後の長い無音を見つけて、曲の行に印を出します。印を押すと、無音を飛ばすかどうかを選べます。',
  'set.eqOn': 'イコライザー', 'set.eqOn.d': 'すべての曲の音質(低音〜高音)をまとめて調整します。',
  'set.nextBig': '次の人を大きく表示', 'set.nextBig.d': '再生バーの上に、次に流すスケーターと曲を大きく表示します。',
  'set.speak': '名前の読み上げ', 'set.speak.d': 'スケーターの曲の前に「○○さん、フリー」と読み上げてから再生します。ネット接続中のみ使えます。',
  'set.skin': 'デザイン', 'set.skin.d': '並びや使い方は同じで、見た目だけが変わります。',
  'set.glass': 'ガラスの効果(Bのとき)', 'set.glass.d': '「しっかり」は縁で背景が曲がって見えます。動きが重いときは「軽め」にしてください。', 'opt.glass.full': 'しっかり', 'opt.glass.lite': '軽め',
  'set.mode': '明るさ', 'set.mode.d': '「自動」は Chromebook の設定に合わせます。',
  'set.accent': 'アクセントカラー', 'set.accent.d': 'デザインBのときに、ボタンや選択中の色を変えます。',
  'set.fs': '文字の大きさ', 'set.fs.d': 'アプリ全体の文字の大きさを変えます。',
  'set.den': '一覧の詰め具合', 'set.den.d': '曲やスケーターの行の高さを変えます。',
  'set.btn': 'ボタンの大きさ', 'set.btn.d': 'タッチ操作なら「大きい」、マウス中心なら「小さい」がおすすめです。',
  'set.libShow': 'ライブラリの表示', 'set.libShow.d': '「プレイリストだけ」にすると右側が画面いっぱいになり、ライブラリは上のボタンで必要なときだけ開きます。',
  'set.lang': '言語 / Language / 언어 / 語言', 'set.lang.d': 'アプリの表示言語を選びます。', 'set.marquee': '長い文字を流して表示', 'set.marquee.d': '見切れている曲名などを横に流して全部見られるようにします。再生中の曲と次の人は常に、ほかの行はマウスを乗せたときに流れます。', 'set.clock': '時計を表示', 'set.clock.d': 'プレイリストの上に、今の時刻を秒まで表示します。',
  'opt.seekSec.5': '5秒', 'opt.seekSec.10': '10秒', 'opt.seekSec.15': '15秒', 'opt.skin.win': 'A', 'opt.skin.ios': 'B',
  'opt.mode.auto': '自動', 'opt.mode.light': 'ライト', 'opt.mode.dark': 'ダーク',
  'opt.fs.s': '小', 'opt.fs.m': '標準', 'opt.fs.l': '大', 'opt.fs.xl': '特大',
  'opt.den.compact': 'コンパクト', 'opt.den.normal': '標準', 'opt.den.comfy': 'ゆったり',
  'opt.btn.l': '大きい', 'opt.btn.s': '小さい', 'opt.libShow.both': '並べて表示', 'opt.libShow.pl': 'プレイリストだけ',
  'opt.lang.ja': '日本語', 'opt.lang.en': 'English', 'opt.lang.ko': '한국어', 'opt.lang.zht': '繁體中文', 'opt.lang.zhs': '简体中文',
  'opt.accent.blue': '青', 'opt.accent.indigo': '藍', 'opt.accent.purple': '紫', 'opt.accent.pink': 'ピンク', 'opt.accent.red': '赤', 'opt.accent.orange': 'オレンジ', 'opt.accent.green': '緑', 'opt.accent.teal': '水色',
  'eqp.flat': 'フラット', 'eqp.bass': '低音を強く', 'eqp.vocal': '声・高音をはっきり', 'eqp.rink': '響きを抑える(リンク)', 'eqp.small': '小さいスピーカー',
  'act.play': '再生 / 一時停止', 'act.next': '次の曲', 'act.prev': '前の曲', 'act.fwd': '早送り', 'act.back': '巻き戻し', 'act.volUp': '音量を上げる', 'act.volDown': '音量を下げる', 'act.prog': 'FP / SP の切り替え'
},
en: {
  'link.dest': 'Choose a destination',
  'link.destD': 'Choose the category for the received songs.',
  'link.destNew': '+ New category…',
  'link.destNewQ': 'Name of the new category',
  'link.toDest': ' → added to "{c}"',
  'link.choose': 'Receive from a phone',
  'link.wifi': 'Receive over Wi-Fi',
  'link.wifiD': 'Fast. Connect the phone and Chromebook to the same Wi-Fi (or tethering).',
  'link.opt': 'Start receiving',
  'link.optD': 'Shows a QR and starts the camera. It reads the colored grid on the phone, so no Wi-Fi or internet is needed.',
  'err.generic': 'An unexpected error occurred. Your data is kept. If it continues, check Diagnostics in Settings.',
  'db.blocked': 'Otobaco is open in another tab. Please close that tab.',
  'imp.stop': 'Stop',
  'imp.now': 'Importing {n} / {m}',
  'imp.empty': 'The file is empty',
  'imp.verify': 'Verification after saving failed',
  'imp.quota': 'Not enough storage',
  'imp.sameName': 'Same name but different content (registered as a separate song)',
  'imp.unreadable': 'Could not read the duration (the file may be damaged)',
  'imp.cancelled': 'Import stopped.',
  'imp.failedN': ' / {n} failed',
  'imp.report': 'Import report',
  'imp.summary': 'Added {a} / skipped as duplicates {b} / failed {c}',
  'imp.failedH': 'Failed files',
  'imp.warnH': 'Files to check',
  'op.import': 'Imported {n} songs',
  'store.low': 'Storage is running low. Remove unneeded songs or make a backup.',
  'store.lowShort': 'Low',
  'catBack': 'Back to categories',
  'catCleared': '{n} songs moved to Uncategorized',
  'catRemoved': 'Removed "{c}" from {n} songs',
  'delPlaying': 'The playing song is included. Playback will stop.',
  'op.delSongs': 'Deleted {n} songs',
  'op.prog': 'Switched to {p}',
  'op.round': 'Round {n} ({p})',
  'op.next': 'Next',
  'op.prev': 'Previous',
  'op.play': 'Play',
  'op.pause': 'Pause',
  'cd.msg': '{n}',
  'op.cd': 'Countdown started ({n}s)',
  'op.cdCancel': 'Countdown cancelled',
  'cd.cancelled': 'Start cancelled',
  'op.stop': 'Emergency stop',
  'prac.stopped': 'Stopped',
  'pw.paused': 'Playback stopped unexpectedly. Resume?',
  'pw.dev': 'The audio output changed.',
  'pw.resume': 'Resume',
  'prac.locked': 'Editing is locked in Practice Mode (change it in Settings)',
  'prac.needPl': 'Select a playlist that has songs',
  'op.pracStart': 'Practice Mode started ({p})',
  'op.pracEnd': 'Practice Mode ended',
  'prac.title': 'Practice Mode',
  'prac.btnT': 'Practice Mode (large display)',
  'prac.chip': 'Practice',
  'prac.endAt': 'Ends at',
  'prac.elapsed': 'Elapsed',
  'prac.min2': 'Minimize',
  'prac.exit': 'End',
  'prac.endQ': 'End Practice Mode? (Playback will not stop.)',
  'prac.ended': 'Practice Mode ended ({m} min)',
  'prac.now': 'NOW',
  'prac.next': 'NEXT',
  'prac.prev': 'Prev',
  'prac.nextB': 'Next',
  'prac.stop': 'STOP',
  'prac.undo': 'Undo last move',
  'prac.undone': 'Undone',
  'prac.noUndo': 'Nothing to undo',
  'prac.log': 'Operation history',
  'op.undo': 'Undid the last move',
  'prac.again': 'Press again',
  'prac.rest': '{r} left',
  'prac.total': 'Total {r}',
  'prac.cycle': 'Cycle up to #{n} of {m}',
  'prac.gap': 'Gap {g}',
  'prac.autoOn': 'Auto-advance on',
  'prac.autoOff': 'Auto-advance off',
  'prac.shuffleOn': 'Shuffle on',
  'prac.notYet': 'Not started yet',
  'prac.pressPlay': 'Press play to start',
  'prac.cancelCd': 'Cancel',
  'prac.pause': 'Pause',
  'prac.play': 'Play',
  'prac.start': 'Practice Mode',
  'prac.start.d': 'Run a session with a large, far-readable display. Editing is locked to prevent mistakes.',
  'prac.go': 'Start',
  'prac.show': 'Show',
  'prac.hist': 'Recent sessions',
  'prac.min': '{n} min',
  'prac.ops': '{n} operations',
  'diag.loading': 'Checking…',
  'set.cdSec': 'Seconds',
  'diag.ver': 'Version',
  'diag.schema': 'data format',
  'diag.browser': 'Browser',
  'diag.storage': 'Storage',
  'diag.storageV': 'Used {u}MB / quota {q}MB / free {f}MB',
  'diag.persist': 'Persistent storage',
  'diag.yes': 'Granted',
  'diag.no': 'Not granted (browser may clear it)',
  'diag.db': 'Database',
  'diag.open': 'open',
  'diag.closed': 'closed',
  'diag.counts': 'Counts',
  'diag.integ': 'Data integrity',
  'diag.ok': 'OK',
  'diag.integBad': 'Songs without audio {a} / orphan audio {b} / broken references {c}',
  'diag.sw': 'Offline support',
  'diag.swOn': 'active',
  'diag.swOff': 'not active yet (reload to enable)',
  'diag.swNo': 'unsupported',
  'diag.offline': 'Offline files',
  'diag.offlineBad': 'Missing: {x}',
  'diag.audio': 'Audio output',
  'diag.outputs': '{n} outputs',
  'diag.lastbk': 'Last backup',
  'diag.conv': 'Converter',
  'diag.errors': 'Recent errors',
  'diag.noErr': 'No errors recorded.',
  'diag.rerun': 'Re-check',
  'diag.repair': 'Repair data',
  'diag.export': 'Export diagnostics',
  'diag.clear': 'Clear error log',
  'diag.rebuild': 'Rebuild offline files',
  'diag.privacy': 'Diagnostics contain no song titles, file names or audio.',
  'diag.exported': 'Exported',
  'diag.repairQ': 'This cleans up songs without audio, orphan audio and broken references. Playable songs are kept. Continue?',
  'diag.repaired': 'Repaired (orphans {a} / skaters {b} / playlists {c})',
  'diag.needNet': 'Connect to the internet first',
  'diag.rebuildQ': 'This clears and re-downloads the offline files. Your songs are not affected.',
  'bk.never': 'No backup yet',
  'bk.last': 'Last backup: {d} ({n} days ago)',
  'bk.sum2': 'Songs {a} / skaters {b} / playlists {c} / about {d}',
  'bk.check': 'Check a file',
  'bk.cancel': 'Stop',
  'bk.v.layout': 'The file structure is invalid',
  'bk.v.dup': 'Duplicate audio entries',
  'bk.v.total': 'Size mismatch (the file may be truncated)',
  'bk.v.noFile': '{n} songs have no audio in this file',
  'bk.v.hash': '{n} audio items are corrupted',
  'bk.verifying': 'Checking {n} / {m}',
  'bk.invalid': 'This file cannot be used: {x}',
  'bk.valid': 'No problems (songs {a} / skaters {b} / playlists {c}). Your current data was not changed.',
  'bk.cancelled': 'Stopped. Your current data was not changed.',
  'bk.newer': 'This file was made by a newer version. Please update the app.',
  'bk.confirm2': 'Replace with the backup from {date} (songs {a} / skaters {b} / playlists {c}).\n\nCurrent data (songs {A} / skaters {B} / playlists {C}) will be replaced.',
  'bk.autoNote': 'Before restoring, your current data is backed up automatically (it will download).',
  'bk.autoMaking': 'Making the pre-restore backup…',
  'bk.autoFail': 'The pre-restore backup failed. Nothing was restored.',
  'bk.writing': 'Writing…',
  'bk.failSafe': 'Restore failed. Your original data is unchanged. ({e})',
  'bk.done2': 'Restored. Counts match (songs {b} / skaters {d} / playlists {f}).',
  'bk.doneDiff': 'Restored, but counts differ from the file (songs {a}→{b} / skaters {c}→{d} / playlists {e}→{f}).',
  'bk.remind': 'No backup for {n} days. You can make one in Settings.',
  'cv.tooBig': 'Too large to convert (up to 400MB)',
  'cv.sizes': '({a} → {b})',
  'cv.cancelled': '{n} stopped (originals kept)',
  'net.off': 'Offline',
  'net.offT': 'No internet. Playback and editing still work.',
  'ver.mixed': 'Mixed file versions detected. If reloading does not fix it, use "Rebuild offline files" in Diagnostics.',
  'integ.warn': '{n} data inconsistencies found. You can repair them in Diagnostics.',
  'upd.msg': 'A new version is available.',
  'upd.now': 'Update now',
  'upd.later': 'Later',
  'upd.confirmPlaying': 'Playback or a practice session is active. Updating will stop it. Update now?',
  'sw.prepFail': 'Offline preparation is incomplete. Reload while online.',
  'setCatT': 'Add a category to the selected songs (a song can have several)',
  'unsetCat': 'Remove',
  'unsetCatT': 'Remove the typed category from the selected songs (none left = Uncategorized)',
  'act.stop': 'Emergency stop',
  'cat.prac': 'Practice',
  'cat.diag': 'Diagnostics',
  'set.yomiOn': 'Skater reading field',
  'set.yomiOn.d': 'Even when off, entered readings are still used for sorting.',
  'set.cdOn': 'Countdown before play',
  'set.cdOn.d': 'Only when you start from a stopped state. Not for auto-advance or timed song changes.',
  'set.cdSec.d': '',
  'set.catView': 'Category display',
  'set.catView.d': 'A list, or a grid of folder icons.',
  'set.catIcon': 'Folder icon size',
  'set.catIcon.d': '',
  'set.pracLock': 'Lock editing in Practice Mode',
  'set.pracLock.d': 'Prevents changing, deleting, importing and restoring.',
  'set.pracConfirm': 'Press twice to confirm (Practice Mode)',
  'set.pracConfirm.d': 'Prevents accidental Next / Prev / FP-SP presses.',
  'set.bkAuto': 'Auto-backup before restore',
  'set.bkAuto.d': 'Lets you go back if a restore goes wrong.',
  'set.bkRemind': 'Backup reminder',
  'set.bkRemind.d': 'Reminds you at startup after this many days.',
  'set.updMode': 'App updates',
  'set.updMode.d': '"Ask" notifies you. "Auto" switches only when not playing or practicing.',
  'opt.cdSec.3': '3 s',
  'opt.cdSec.5': '5 s',
  'opt.cdSec.10': '10 s',
  'opt.catView.list': 'List',
  'opt.catView.icon': 'Icons',
  'opt.catIcon.s': 'S',
  'opt.catIcon.m': 'M',
  'opt.catIcon.l': 'L',
  'opt.bkRemind.0': 'Off',
  'opt.bkRemind.7': '7 days',
  'opt.bkRemind.14': '14 days',
  'opt.bkRemind.30': '30 days',
  'opt.updMode.ask': 'Ask',
  'opt.updMode.auto': 'Auto',
  appName: 'Otobaco', songs: 'Songs', skaters: 'Skaters', library: 'Library', playlist: 'Playlist',
  searchSong: 'Search songs', searchName: 'Search names', ops: 'Tools', opsTitle: 'Open import, category and add tools',
  addToList: 'Add to list', add: 'Add', clearSel: 'Clear', importFiles: 'Import files', importFilesT: 'Choose audio files (Google Drive and USB drives work too)',
  importDir: 'Import folder', importDirT: 'Import a whole folder (the folder name becomes the category)', foldAll: 'Fold all', foldT: 'Collapse / expand all categories',
  selectAll: 'Select all', selectAllShown: 'Select all shown', all: 'All', allBtn: 'All', catName: 'Category', setCat: 'Set category', addToPlTitle: 'Add to playlist',
  delSelT: 'Delete selected songs', skNew: 'New skater', addSkToPlT: 'Add selected skaters to the playlist', helpT: 'How to use (tutorial)', settings: 'Settings',
  libOpenT: 'Show / hide the library', choosePl: 'Choose a playlist', new: 'New', newPlT: 'New playlist', rename: 'Rename', delPlT: 'Delete playlist',
  playFromTop: 'Play from top', progT: 'Program to play for skaters this round', roundT: 'Each time the list wraps to the top, FP and SP swap. Skaters without an SP play their FP.',
  details: 'Details', detT: 'Open loop range and total time settings', roundReset: 'Back to round 1', cycleFrom: 'Loop 1 –', cycleTo: '', uptoFrom: 'Total from 1 to', uptoTo: '',
  editTitle: 'Edit title', shuffle: 'Shuffle', prevT: 'Previous', playPause: 'Play / pause', nextT: 'Next (skip)', gap: 'Gap', gapT: 'Seconds to wait before the next song',
  limit: 'Song cut', limitT: 'Move to the next song after this time (Off plays to the end)', volume: 'Volume', position: 'Position', dropHere: 'Drop audio files here',
  secN: '{n}s', off: 'Off', uncat: 'Uncategorized', noAudio: 'No audio files were found', saveFail: 'Could not save (check free space)',
  imported: 'Imported {n} songs', importedSkip: ' ({n} already imported)', renamed: 'Renamed to "{v}"',
  scanRunning: 'Checking silence… ({n} left)', scanFound: 'Songs with silence: {n}',
  silMsg: 'There is {h}s of silence at the start and {e}s at the end.', silAsk: 'Skip the silence when playing? (The original file is not changed.)', silNowCut: 'Silence is currently skipped.',
  silCut: 'Skip silence', silKeep: 'Play as is', silCutDone: 'Silence will be skipped', silKeepDone: 'Silence will be played',
  silCutting: 'Skipping silence (tap to change)', silCutShort: 'Trimmed', silKept: 'Silence kept (tap to change)', silFoundT: 'Silence found (tap to choose)', silShort: 'Silence {s}s',
  trackVolT: 'Volume of this song', reset: 'Reset', allCats: 'All categories ({n})', countSongs: '{n} song(s) · {d}', noMatchSong: 'No matching songs',
  emptyLib: 'Open "Tools" at the top right of the library and choose "Import files".<br>Google Drive, My files and USB drives are on the left of the file picker.<br>Tap ? at the bottom left for a guide.',
  selCat: 'Select this whole category', select: 'Select', unplayable: 'Unplayable?', playThis: 'Play this song', selSongs: '{n} songs selected', selSk: '{n} skaters selected',
  needSelSong: 'Select songs first', needCat: 'Enter a category name', catSet: 'Moved {n} songs to "{c}"', plDefault: 'Playlist {n}',
  addedTo: 'Added {x} to "{p}"', nSongs: '{n} song(s)', delSongsQ: 'Delete {n} selected songs from the app? The original files stay.',
  allClubs: 'All clubs ({n})', nPeople: '{n} skater(s)', noClub: 'No club', notSet: 'Not set', none: 'None', close: 'Close', skEdit: 'Songs & details',
  name: 'Name', club: 'Club', clubEx: 'e.g. City FSC', setFP: 'Use this song as FP', setSP: 'Use this song as SP', removeFromSk: 'Remove from this skater',
  skNoSongs: 'No songs yet. Add one below.', addSong: '+ Add a song…', delSk: 'Delete skater', noMatchSk: 'No matching skaters',
  emptySk: 'Open "Tools" at the top right and choose "New skater", then assign songs.<br>Set an FP (and an SP if needed) and the playlist switches automatically.',
  skDefault: 'Skater {n}', needSelSk: 'Select skaters first', delSkQ: 'Delete "{n}"? (Songs are kept.)', skSongAdded: 'Added "{s}" to {n}',
  newPlQ: 'Name of the new playlist', renPlQ: 'Playlist name', delPlQ: 'Delete "{n}"? (Songs and skaters stay in the library.)',
  progSet: 'This round plays the skaters\' {p}', cycleSet: 'Looping items 1–{n}', cycleAll: 'Looping all items', roundResetDone: 'Back to round 1 (FP)',
  roundNext: 'Round {n}: skaters play their {p}', deletedSk: '(deleted skater)', noSong: 'No song', noSongReg: 'No song assigned', deletedSong: '(deleted song)',
  noPl: 'No playlists', roundN: 'Round {n}', emptyPl: 'Add songs or skaters from the library', noPlYet: 'Create one with "New" or add from the library',
  allN: 'All {n}', cycleLine: 'Loop ends here ↑ · items below are not looped', dragTitle: 'Drag to reorder', numTitle: 'Show total time up to here', origLen: 'Original length',
  cumTitle: 'From item 1 to the end of this song (gaps included)', cum: 'Σ {d}', moveUp: 'Move up', moveDown: 'Move down', removeFromPl: 'Remove from playlist',
  gapN: '{g} gaps', limitN: 'song cut {l}', including: 'incl. {x}', oneRound: '1 round: {n} items · {d}', ofAll: ' (of {n})',
  nowRest: '{r} left until item {n} ends · {w}ends ~{e}', ifPlay: 'if played, ', sumPlaying: 'To item {n}: {r} left → ends ~{e}',
  shuffleNoCalc: 'Remaining time is not calculated while shuffling', shuffling: 'Shuffling', fromTop: 'Starting now from the top, item {n} ends ~{e}',
  sumIdle: 'To item {n}: {d} · starting now ends ~{e}', cycleShort: '(loop 1–{n})',
  dragSame: 'Position {n} (unchanged)', dragHere: 'Drop here → position {n}', dragOrig: 'Unchanged', dragTo: '→ position {n}', moved: 'Moved {a} → {b}',
  dropHere: 'Add here → position {n}', dropHint: 'Drag onto the playlist', andMore: '+{n} more', quote: '“{x}”', addedAtN: 'Added {x} to “{p}” at position {n}',
  pressPlay: 'Press the play button', nothingPlayable: 'No playable songs', cantPlaySkip: 'Cannot play "{s}", skipping',
  noDataSkip: 'Data for "{s}" not found, skipping', badFormat: '"{s}" is in a format this device cannot play, skipping', recovered: 'Playback was interrupted and has resumed',
  stuckRecovered: 'Playback was stuck and has resumed', noTrack: 'No song selected', npHint: 'Import files, then press play', nextIn: 'Next in {g}',
  skNoSongSkip: '{n} has no song, skipping', songMissingSkip: 'Song not found, skipping',
  endReached: 'Reached the end. Press play to start the next round', readyNext: 'Next song is ready. Press play to start',
  rep0: 'Repeat off', rep1: 'Repeat all (continue rounds)', rep2: 'Repeat one',
  nextLabel: 'Next', nextSoon: 'Soon', manualStart: 'Starts with play',
  sayFree: '{n}, free skating', sayShort: '{n}, short program',
  pressKey: 'Press a key…', unset: 'Not set', change: 'Change', resetDefault: 'Restore defaults',
  keysDesc: 'Press "Change", then press the key to assign (combinations with Shift, Ctrl or Alt are fine). Esc cancels.',
  version: 'Version', tutorial: 'How to use (tutorial)', tutorialD: 'Explains every feature step by step with examples.', open: 'Open', storage: 'Storage',
  scanNow: 'Check all songs again', speakNote: 'Reading may not work without an internet connection.', speakTest: 'Test reading', presets: 'Presets', beta: 'Beta',
  storeUse: 'Used {u} / free {f}', notPersist: ' · not persistent', notPersistT: 'Storage is not persistent. Installing the app makes song data less likely to be removed.',
  updateReady: 'A new version is ready. Reopen the app when playback is finished', noStorage: 'Saving is not available in this browser', toc: 'Contents', prev: 'Back', next: 'Next', finish: 'Done',
  'ex.songA': 'Song A', 'ex.songB': 'Song B', 'ex.songC': 'Song C', 'ex.songD': 'Song D', 'ex.skA': 'Skater A', 'ex.skB': 'Skater B', 'ex.clubA': 'Club A', 'ex.clubB': 'Club B',
  'cat.play': 'Playback', 'cat.tracks': 'Songs', 'cat.sound': 'Sound', 'cat.skate': 'Skating', 'cat.display': 'Display', 'cat.keys': 'Keyboard', 'cat.lang': 'Language', 'cat.about': 'About',
  "set.convQ": "MP3 conversion quality", "set.convQ.d": "Converts songs that can’t be played as they are (WMA, AIFF, etc.) to MP3. “High” is 256 kbps (clean); “Low” is 128 kbps (half the size).", "opt.convQ.hi": "High", "opt.convQ.lo": "Low", "cv.row": "{k} → convert to MP3", "cv.rowT": "{k} can’t be played as is. Tap to convert to MP3", "cv.ask": "{n} song(s) are {k}, which can’t be played as is.\n\nConvert them to MP3? (Quality: {q}. You can change this under Settings → Songs.)", "cv.later": "To convert later, tap “→ convert to MP3” on the song row.", "cv.noFF": "The converter isn’t ready yet. Try again while connected to the internet.", "cv.fail": "Couldn’t convert {s}{e}", "cv.failN": "{n} song(s) couldn’t be converted ({s}). They may be copy-protected or damaged.", "cv.done": "Converted {n} song(s) to MP3.", "cv.stop": "Stop", "cv.prep": "Preparing the converter… {p}%", "cv.starting": "Starting conversion…", "cv.now": "Converting to MP3 {n}/{m}", "cv.cantPlay": "“{s}” is {k} and can’t be played. Use “→ convert to MP3” on its row.", "cv.st.ready": "Converter: ready (works offline)", "cv.st.loading": "Converter: downloading… {p}%", "cv.st.error": "Converter: download failed", "cv.st.none": "Converter: not prepared yet (prepares automatically when online)", "cv.prepNow": "Prepare now", "cv.need": "Songs to convert: {n}", "cv.needNone": "No songs need converting", "cv.convAll": "Convert all ({n})", "sort.l": "Sort", "sort.asc": "A→Z", "sort.desc": "Z→A", "sort.added": "Added", "sort.asc.t": "Sort in gojūon order (あ→ん) / A→Z", "sort.desc.t": "Reverse order (ん→あ) / Z→A", "sort.added.t": "Sort by the order they were added", "yomi": "Reading (for sorting, optional)", "yomiEx": "e.g. たなか はなこ", "link.btn": "Import from a nearby phone", "link.btn.t": "Receive songs by reading the colored grid on the phone screen with the camera (no Wi-Fi or internet)", "link.noMod": "Couldn’t load the receiver. Reopen the app once while connected to the internet.", "link.done": "Imported {n} song(s) from the phone.", "set.smartSort": "Smart sort", "set.smartSort.d": "Off: sorts by the first character only (same first character keeps the order added). On: when first characters match, it compares on to where the names differ. Numbers also sort 2 → 10.",
  "cat.backup": "Backup & restore", "bk.exp": "Export (backup)", "bk.exp.d": "Packs songs (including the audio files), skaters, playlists and settings into one file. Restoring it on another device gives you exactly the same state.", "bk.sum": "Now: {a} songs · {b} skaters · {c} playlists", "bk.save": "Save to file", "bk.share": "Send to another device", "bk.shareNo": "Couldn’t send directly from this device, so the file was saved instead. Send it with Google Drive, a messaging app, etc.", "bk.making": "Creating the file…", "bk.saved": "Saved {f} ({d}) to your Downloads folder.", "bk.sent": "Sent {f}.", "bk.imp": "Restore", "bk.imp.d": "Reads an exported file (.otobako) and returns to that exact state. All songs, skaters and playlists currently on this device will be replaced.", "bk.pick": "Choose file", "bk.bad": "This is not an Otobako backup file, or the file is damaged.", "bk.confirm": "Backup made on {date}.\n{a} songs · {b} skaters · {c} playlists\n\nEverything on this device will be replaced. Restore?", "bk.restoring": "Restoring… {n}/{m} songs", "bk.done": "Restored. Reloading…", "bk.fail": "Something went wrong: {e}", "bk.space": "There may not be enough free space (about {d} needed). Continue?", "bk.empty": "There is nothing to export yet.", "bk.tip": "Example: on a Chromebook, put the file in Google Drive from the Files app; on a phone, use “Choose file” and pick it from Google Drive.",
  'set.autoNext': 'Continuous playback', 'set.autoNext.d': 'When off, playback stops after each song and the next one waits. Press play to start it.',
  'set.fadeIn': 'Fade in', 'set.fadeIn.d': 'Gradually raise the volume when a song starts or resumes.', 'set.fadeInSec': 'Fade-in length',
  'set.fadeOut': 'Fade out', 'set.fadeOut.d': 'Gradually lower the volume before Next, Previous, switching songs and "Song cut" (pause stops at once).', 'set.fadeOutSec': 'Fade-out length',
  'set.seekSec': 'Arrow-key skip', 'set.seekSec.d': 'Seconds to go back / forward with the ← → keys.',
  'set.trackVol': 'Per-song volume', 'set.trackVol.d': 'When on, each song row gets a "…" button to adjust its volume by ±12 dB.',
  'set.silence': 'Detect silence', 'set.silence.d': 'Finds long silence at the start or end of songs and marks the row. Tap the mark to choose whether to skip it.',
  'set.eqOn': 'Equalizer', 'set.eqOn.d': 'Adjust the tone (bass to treble) for all songs.',
  'set.nextBig': 'Show next skater large', 'set.nextBig.d': 'Shows the next skater and song in large text above the player.',
  'set.speak': 'Read names aloud', 'set.speak.d': 'Before a skater\'s song, reads "Name, free skating" aloud, then plays. Requires an internet connection.',
  'set.skin': 'Design', 'set.skin.d': 'Only the look changes; the layout and controls stay the same.',
  'set.glass': 'Glass effect (design B)', 'set.glass.d': 'Full bends the background at the edges. Choose Light if it feels slow.', 'opt.glass.full': 'Full', 'opt.glass.lite': 'Light',
  'set.mode': 'Appearance', 'set.mode.d': '"Auto" follows your Chromebook setting.',
  'set.accent': 'Accent color', 'set.accent.d': 'Changes the color of buttons and selections in design B.',
  'set.fs': 'Text size', 'set.fs.d': 'Changes the text size of the whole app.',
  'set.den': 'List density', 'set.den.d': 'Changes the height of song and skater rows.',
  'set.btn': 'Button size', 'set.btn.d': '"Large" suits touch screens; "Small" suits mouse use.',
  'set.libShow': 'Library display', 'set.libShow.d': '"Playlist only" gives the playlist the full width; open the library with the button at the top when needed.',
  'set.lang': '言語 / Language / 언어 / 語言', 'set.lang.d': 'Choose the display language.', 'set.marquee': 'Scroll long text', 'set.marquee.d': 'Scrolls cut-off titles sideways so you can read them. The current song and next skater always scroll; other rows scroll when you hover over them.', 'set.clock': 'Show clock', 'set.clock.d': 'Shows the current time, to the second, above the playlist.',
  'opt.seekSec.5': '5s', 'opt.seekSec.10': '10s', 'opt.seekSec.15': '15s', 'opt.skin.win': 'A', 'opt.skin.ios': 'B',
  'opt.mode.auto': 'Auto', 'opt.mode.light': 'Light', 'opt.mode.dark': 'Dark',
  'opt.fs.s': 'Small', 'opt.fs.m': 'Normal', 'opt.fs.l': 'Large', 'opt.fs.xl': 'Extra large',
  'opt.den.compact': 'Compact', 'opt.den.normal': 'Normal', 'opt.den.comfy': 'Spacious',
  'opt.btn.l': 'Large', 'opt.btn.s': 'Small', 'opt.libShow.both': 'Side by side', 'opt.libShow.pl': 'Playlist only',
  'opt.lang.ja': '日本語', 'opt.lang.en': 'English', 'opt.lang.ko': '한국어', 'opt.lang.zht': '繁體中文', 'opt.lang.zhs': '简体中文',
  'opt.accent.blue': 'Blue', 'opt.accent.indigo': 'Indigo', 'opt.accent.purple': 'Purple', 'opt.accent.pink': 'Pink', 'opt.accent.red': 'Red', 'opt.accent.orange': 'Orange', 'opt.accent.green': 'Green', 'opt.accent.teal': 'Teal',
  'eqp.flat': 'Flat', 'eqp.bass': 'Bass boost', 'eqp.vocal': 'Clear vocals', 'eqp.rink': 'Less echo (rink)', 'eqp.small': 'Small speaker',
  'act.play': 'Play / pause', 'act.next': 'Next song', 'act.prev': 'Previous song', 'act.fwd': 'Fast forward', 'act.back': 'Rewind', 'act.volUp': 'Volume up', 'act.volDown': 'Volume down', 'act.prog': 'Switch FP / SP'
},
ko: {
  'link.dest': '저장할 곳 정하기',
  'link.destD': '받은 곡을 넣을 분류를 고르세요.',
  'link.destNew': '＋ 새 분류 만들기…',
  'link.destNewQ': '새 분류 이름',
  'link.toDest': ' → 「{c}」에 넣었습니다',
  'link.choose': '스마트폰에서 받기',
  'link.wifi': 'Wi-Fi로 연결해 받기',
  'link.wifiD': '빠름. 스마트폰과 Chromebook을 같은 Wi-Fi(테더링)에 연결합니다.',
  'link.opt': '받기 시작',
  'link.optD': 'QR을 표시하고 카메라를 켭니다. 스마트폰의 색 격자를 읽으므로 Wi-Fi·인터넷이 필요 없습니다.',
  'err.generic': '예상치 못한 오류가 발생했습니다. 데이터는 보존됩니다. 계속되면 설정의 "진단"을 확인하세요.',
  'db.blocked': '다른 탭에서 Otobaco가 열려 있습니다. 해당 탭을 닫아 주세요.',
  'imp.stop': '중지',
  'imp.now': '가져오는 중 {n} / {m}',
  'imp.empty': '파일이 비어 있습니다',
  'imp.verify': '저장 후 확인에 실패했습니다',
  'imp.quota': '저장 공간이 부족합니다',
  'imp.sameName': '이름은 같지만 내용이 다른 곡입니다(별도 곡으로 등록)',
  'imp.unreadable': '재생 시간을 읽을 수 없습니다(손상되었을 수 있음)',
  'imp.cancelled': '가져오기를 중지했습니다.',
  'imp.failedN': ' / 실패 {n}건',
  'imp.report': '가져오기 결과',
  'imp.summary': '추가 {a}건 / 중복 제외 {b}건 / 실패 {c}건',
  'imp.failedH': '실패한 파일',
  'imp.warnH': '확인이 필요한 파일',
  'op.import': '곡 가져오기({n}건)',
  'store.low': '저장 공간이 부족합니다. 불필요한 곡을 정리하거나 백업하세요.',
  'store.lowShort': '부족',
  'catBack': '분류 목록으로',
  'catCleared': '{n}곡을 미분류로 이동했습니다',
  'catRemoved': '{n}곡에서 분류 "{c}"를 제거했습니다',
  'delPlaying': '재생 중인 곡이 포함되어 있습니다. 삭제하면 재생이 멈춥니다.',
  'op.delSongs': '곡 삭제({n}건)',
  'op.prog': '{p}(으)로 전환',
  'op.round': '{n}회차({p})',
  'op.next': '다음',
  'op.prev': '이전',
  'op.play': '재생',
  'op.pause': '일시정지',
  'cd.msg': '{n}',
  'op.cd': '카운트다운 시작({n}초)',
  'op.cdCancel': '카운트다운 취소',
  'cd.cancelled': '재생 시작을 취소했습니다',
  'op.stop': '긴급 정지',
  'prac.stopped': '정지했습니다',
  'pw.paused': '재생이 멈췄습니다. 다시 재생할까요?',
  'pw.dev': '오디오 출력 장치가 바뀌었습니다.',
  'pw.resume': '재생',
  'prac.locked': '연습 운영 모드에서는 편집할 수 없습니다(설정에서 해제 가능)',
  'prac.needPl': '곡이 있는 재생목록을 선택하세요',
  'op.pracStart': '연습 운영 모드 시작({p})',
  'op.pracEnd': '연습 운영 모드 종료',
  'prac.title': '연습 운영 모드',
  'prac.btnT': '연습 운영 모드(큰 화면)',
  'prac.chip': '연습 중',
  'prac.endAt': '종료 예정',
  'prac.elapsed': '경과',
  'prac.min2': '작게',
  'prac.exit': '종료',
  'prac.endQ': '연습 운영 모드를 종료할까요? (재생은 멈추지 않습니다)',
  'prac.ended': '연습 운영 모드를 종료했습니다({m}분)',
  'prac.now': '지금',
  'prac.next': '다음',
  'prac.prev': '이전',
  'prac.nextB': '다음',
  'prac.stop': '긴급 정지',
  'prac.undo': '직전 조작 취소',
  'prac.undone': '되돌렸습니다',
  'prac.noUndo': '되돌릴 조작이 없습니다',
  'prac.log': '조작 기록',
  'op.undo': '직전 조작을 되돌림',
  'prac.again': '한 번 더',
  'prac.rest': '남은 시간 {r}',
  'prac.total': '전체 {r}',
  'prac.cycle': '{n}번째까지 순환(총 {m}건)',
  'prac.gap': '곡 간격 {g}',
  'prac.autoOn': '자동 연속 재생 켬',
  'prac.autoOff': '자동 연속 재생 끔',
  'prac.shuffleOn': '셔플 중',
  'prac.notYet': '아직 재생하지 않았습니다',
  'prac.pressPlay': '재생 버튼으로 시작',
  'prac.cancelCd': '취소',
  'prac.pause': '일시정지',
  'prac.play': '재생',
  'prac.start': '연습 운영 모드',
  'prac.start.d': '대여 연습 등에서 멀리서도 보이는 큰 화면으로 운영합니다. 실수를 막기 위해 편집이 잠깁니다.',
  'prac.go': '시작',
  'prac.show': '화면으로',
  'prac.hist': '최근 연습',
  'prac.min': '{n}분',
  'prac.ops': '조작 {n}회',
  'diag.loading': '확인 중…',
  'set.cdSec': '초',
  'diag.ver': '버전',
  'diag.schema': '데이터 형식',
  'diag.browser': '브라우저',
  'diag.storage': '저장 공간',
  'diag.storageV': '사용 {u}MB / 한도 {q}MB / 여유 {f}MB',
  'diag.persist': '데이터 보호',
  'diag.yes': '고정됨',
  'diag.no': '미고정(브라우저가 삭제할 수 있음)',
  'diag.db': '데이터베이스',
  'diag.open': '연결됨',
  'diag.closed': '연결 안 됨',
  'diag.counts': '건수',
  'diag.integ': '데이터 무결성',
  'diag.ok': '이상 없음',
  'diag.integBad': '오디오 없는 곡 {a} / 고아 오디오 {b} / 참조 끊김 {c}',
  'diag.sw': '오프라인 지원',
  'diag.swOn': '활성',
  'diag.swOff': '아직 적용 안 됨(새로고침 시 활성화)',
  'diag.swNo': '미지원',
  'diag.offline': '오프라인용 파일',
  'diag.offlineBad': '부족: {x}',
  'diag.audio': '오디오 출력',
  'diag.outputs': '출력 {n}개',
  'diag.lastbk': '마지막 백업',
  'diag.conv': '변환 기능',
  'diag.errors': '최근 오류',
  'diag.noErr': '기록된 오류가 없습니다.',
  'diag.rerun': '다시 점검',
  'diag.repair': '데이터 복구',
  'diag.export': '진단 정보 내보내기',
  'diag.clear': '오류 기록 삭제',
  'diag.rebuild': '오프라인 파일 다시 받기',
  'diag.privacy': '진단 정보에는 곡명·파일명·오디오가 포함되지 않습니다.',
  'diag.exported': '내보냈습니다',
  'diag.repairQ': '오디오 없는 곡 등록, 고아 오디오, 없는 곡 참조를 정리합니다. 재생 가능한 곡은 유지됩니다. 실행할까요?',
  'diag.repaired': '복구했습니다(고아 {a} / 스케이터 {b} / 재생목록 {c})',
  'diag.needNet': '인터넷에 연결한 뒤 실행하세요',
  'diag.rebuildQ': '오프라인 파일을 지우고 다시 받습니다. 곡 데이터는 삭제되지 않습니다.',
  'bk.never': '아직 백업하지 않았습니다',
  'bk.last': '마지막 백업: {d}({n}일 전)',
  'bk.sum2': '곡 {a} / 스케이터 {b} / 재생목록 {c} / 약 {d}',
  'bk.check': '파일 검사',
  'bk.cancel': '중지',
  'bk.v.layout': '파일 구조가 올바르지 않습니다',
  'bk.v.dup': '같은 오디오가 중복되어 있습니다',
  'bk.v.total': '파일 크기가 일치하지 않습니다(중간에 잘렸을 수 있음)',
  'bk.v.noFile': '오디오가 없는 곡이 {n}건 있습니다',
  'bk.v.hash': '내용이 손상된 오디오가 {n}건 있습니다',
  'bk.verifying': '검사 중 {n} / {m}',
  'bk.invalid': '이 파일은 사용할 수 없습니다: {x}',
  'bk.valid': '문제없습니다(곡 {a} / 스케이터 {b} / 재생목록 {c}). 현재 데이터는 변경되지 않았습니다.',
  'bk.cancelled': '중지했습니다. 현재 데이터는 변경되지 않았습니다.',
  'bk.newer': '이 파일은 더 새로운 버전에서 만들어졌습니다. 앱을 업데이트하세요.',
  'bk.confirm2': '{date} 백업(곡 {a} / 스케이터 {b} / 재생목록 {c})으로 바꿉니다.\n\n현재 데이터(곡 {A} / 스케이터 {B} / 재생목록 {C})는 사라집니다.',
  'bk.autoNote': '복원 전에 현재 데이터를 자동으로 백업합니다(다운로드됩니다).',
  'bk.autoMaking': '복원 전 백업을 만드는 중…',
  'bk.autoFail': '복원 전 백업에 실패했습니다. 복원은 하지 않았습니다.',
  'bk.writing': '쓰는 중…',
  'bk.failSafe': '복원하지 못했습니다. 원래 데이터는 변경되지 않았습니다.({e})',
  'bk.done2': '복원했습니다. 건수가 일치합니다(곡 {b} / 스케이터 {d} / 재생목록 {f}).',
  'bk.doneDiff': '복원했지만 파일 내용과 건수가 다릅니다(곡 {a}→{b} / 스케이터 {c}→{d} / 재생목록 {e}→{f}).',
  'bk.remind': '{n}일 동안 백업하지 않았습니다. 설정에서 백업할 수 있습니다.',
  'cv.tooBig': '너무 커서 변환할 수 없습니다(최대 400MB)',
  'cv.sizes': '({a} → {b})',
  'cv.cancelled': '{n}건 중지(원본 유지)',
  'net.off': '오프라인',
  'net.offT': '인터넷에 연결되어 있지 않습니다. 재생과 편집은 그대로 사용할 수 있습니다.',
  'ver.mixed': '파일 버전이 섞여 있습니다. 새로고침으로 해결되지 않으면 진단의 "오프라인 파일 다시 받기"를 실행하세요.',
  'integ.warn': '데이터 불일치가 {n}건 있습니다. 설정의 "진단"에서 복구할 수 있습니다.',
  'upd.msg': '새 버전이 있습니다.',
  'upd.now': '지금 업데이트',
  'upd.later': '나중에',
  'upd.confirmPlaying': '재생 중이거나 연습 중입니다. 업데이트하면 재생이 멈춥니다. 업데이트할까요?',
  'sw.prepFail': '오프라인 준비가 완료되지 않았습니다. 인터넷에 연결한 상태로 새로고침하세요.',
  'setCatT': '선택한 곡에 분류를 추가합니다(여러 분류 가능)',
  'unsetCat': '분류 제거',
  'unsetCatT': '입력한 분류를 선택한 곡에서 제거합니다(없으면 미분류)',
  'act.stop': '긴급 정지',
  'cat.prac': '연습 운영',
  'cat.diag': '진단',
  'set.yomiOn': '스케이터 읽기 칸',
  'set.yomiOn.d': '꺼도 입력한 읽기는 정렬에 사용됩니다.',
  'set.cdOn': '재생 전 카운트다운',
  'set.cdOn.d': '정지 상태에서 재생 버튼으로 시작할 때만 작동합니다. 자동 진행이나 곡 전환에는 작동하지 않습니다.',
  'set.cdSec.d': '',
  'set.catView': '분류 표시 방식',
  'set.catView.d': '목록 또는 폴더 아이콘 배열로 표시합니다.',
  'set.catIcon': '폴더 아이콘 크기',
  'set.catIcon.d': '',
  'set.pracLock': '연습 운영 모드 중 편집 잠금',
  'set.pracLock.d': '곡/재생목록의 변경, 삭제, 가져오기, 복원을 막습니다.',
  'set.pracConfirm': '연습 운영 모드에서 두 번 눌러 확인',
  'set.pracConfirm.d': '다음·이전·FP/SP 전환을 잘못 눌러도 바로 작동하지 않습니다.',
  'set.bkAuto': '복원 전 자동 백업',
  'set.bkAuto.d': '복원이 잘못되어도 원래대로 되돌릴 수 있습니다.',
  'set.bkRemind': '백업 알림',
  'set.bkRemind.d': '마지막 백업 후 지정한 일수가 지나면 시작 시 알려 줍니다.',
  'set.updMode': '앱 업데이트',
  'set.updMode.d': '"확인"은 새 버전을 알려 줍니다. "자동"은 재생·연습 중이 아닐 때만 전환합니다.',
  'opt.cdSec.3': '3초',
  'opt.cdSec.5': '5초',
  'opt.cdSec.10': '10초',
  'opt.catView.list': '목록',
  'opt.catView.icon': '아이콘',
  'opt.catIcon.s': '소',
  'opt.catIcon.m': '중',
  'opt.catIcon.l': '대',
  'opt.bkRemind.0': '안 함',
  'opt.bkRemind.7': '7일',
  'opt.bkRemind.14': '14일',
  'opt.bkRemind.30': '30일',
  'opt.updMode.ask': '확인',
  'opt.updMode.auto': '자동',
  appName: '오토바코', songs: '곡', skaters: '스케이터', library: '라이브러리', playlist: '재생목록',
  searchSong: '곡 이름 검색', searchName: '이름 검색', ops: '도구', opsTitle: '가져오기·분류·추가 도구 열기',
  addToList: '목록에 추가', add: '추가', clearSel: '선택 해제', importFiles: '파일 가져오기', importFilesT: '오디오 파일 선택(Google 드라이브·USB도 가능)',
  importDir: '폴더째로', importDirT: '폴더째로 가져오기(폴더 이름이 분류가 됩니다)', foldAll: '분류 접기/펴기', foldT: '모든 분류를 접기/펴기',
  selectAll: '모두 선택', selectAllShown: '표시된 항목 모두 선택', all: '모두', allBtn: '전체', catName: '분류 이름', setCat: '분류하기', addToPlTitle: '재생목록에 추가',
  delSelT: '선택한 곡 삭제', skNew: '스케이터 등록', addSkToPlT: '선택한 스케이터를 재생목록에', helpT: '사용법(튜토리얼)', settings: '설정',
  libOpenT: '라이브러리 열기/닫기', choosePl: '재생목록 선택', new: '새로 만들기', newPlT: '새 재생목록', rename: '이름 변경', delPlT: '재생목록 삭제',
  playFromTop: '처음부터 재생', progT: '이번 회차에 스케이터에게 틀 곡', roundT: '끝까지 재생하고 처음으로 돌아올 때마다 FP와 SP가 바뀝니다. SP가 없는 사람은 FP를 틉니다.',
  details: '자세히', detT: '반복 범위와 합계 시간 설정 열기', roundReset: '1회차로', cycleFrom: '반복 1〜', cycleTo: '번째', uptoFrom: '1번째부터', uptoTo: '번째까지 합계',
  editTitle: '곡 이름 편집', shuffle: '셔플', prevT: '이전', playPause: '재생/일시정지', nextT: '다음(건너뛰기)', gap: '곡 간격', gapT: '곡이 끝나고 다음 곡까지 기다리는 초',
  limit: '곡 끊기', limitT: '이 시간이 지나면 다음 곡으로 넘어갑니다(끄면 끝까지 재생)', volume: '음량', position: '재생 위치', dropHere: '여기에 오디오 파일을 놓으세요',
  secN: '{n}초', off: '끄기', uncat: '미분류', noAudio: '오디오 파일을 찾을 수 없습니다', saveFail: '저장할 수 없습니다(남은 용량을 확인하세요)',
  imported: '{n}곡을 가져왔습니다', importedSkip: '({n}곡은 이미 있음)', renamed: '곡 이름을 「{v}」(으)로 바꿨습니다',
  scanRunning: '무음 확인 중…(남은 {n}곡)', scanFound: '무음이 있는 곡: {n}곡',
  silMsg: '곡 앞에 {h}초, 끝에 {e}초의 무음이 있습니다.', silAsk: '재생할 때 무음을 건너뛸까요?(원본 파일은 바뀌지 않습니다)', silNowCut: '지금은 무음을 건너뛰고 재생합니다.',
  silCut: '무음 건너뛰기', silKeep: '그대로 재생', silCutDone: '무음을 건너뛰고 재생합니다', silKeepDone: '무음도 그대로 재생합니다',
  silCutting: '무음 건너뛰는 중(눌러서 변경)', silCutShort: '무음 컷', silKept: '무음 그대로(눌러서 변경)', silFoundT: '무음이 있습니다(눌러서 선택)', silShort: '무음 {s}초',
  trackVolT: '이 곡의 음량', reset: '초기화', allCats: '모든 분류({n})', countSongs: '{n}곡·{d}', noMatchSong: '해당하는 곡이 없습니다',
  emptyLib: '라이브러리 오른쪽 위의 「도구」→「파일 가져오기」에서 오디오 파일을 고르세요.<br>선택 화면 왼쪽에서 Google 드라이브·내 파일·USB를 열 수 있습니다.<br>사용법은 왼쪽 아래 ? 버튼에서 볼 수 있습니다.',
  selCat: '이 분류 모두 선택', select: '선택', unplayable: '재생 불가?', playThis: '이 곡 재생', selSongs: '{n}곡 선택됨', selSk: '{n}명 선택됨',
  needSelSong: '먼저 곡을 선택하세요', needCat: '분류 이름을 입력하세요', catSet: '{n}곡을 「{c}」(으)로 분류했습니다', plDefault: '재생목록{n}',
  addedTo: '「{p}」에 {x}을(를) 추가했습니다', nSongs: '{n}곡', delSongsQ: '선택한 {n}곡을 앱에서 삭제합니다. 원본 파일은 지워지지 않습니다. 계속할까요?',
  allClubs: '모든 클럽({n}명)', nPeople: '{n}명', noClub: '클럽 미등록', notSet: '미설정', none: '없음', close: '닫기', skEdit: '곡 등록·편집',
  name: '이름', club: '클럽', clubEx: '예: ○○FSC', setFP: '이 곡을 FP로', setSP: '이 곡을 SP로', removeFromSk: '이 스케이터에서 빼기',
  skNoSongs: '아직 곡이 없습니다. 아래에서 추가하세요.', addSong: '＋ 곡 추가…', delSk: '스케이터 삭제', noMatchSk: '해당하는 스케이터가 없습니다',
  emptySk: '라이브러리 오른쪽 위의 「도구」→「스케이터 등록」으로 이름을 등록하고 곡을 지정하세요.<br>FP(필요하면 SP)를 정해 두면 재생목록에서 자동으로 바뀝니다.',
  skDefault: '스케이터{n}', needSelSk: '먼저 스케이터를 선택하세요', delSkQ: '「{n}」을(를) 삭제할까요?(곡은 남습니다)', skSongAdded: '{n}에게 「{s}」을(를) 추가했습니다',
  newPlQ: '새 재생목록 이름', renPlQ: '재생목록 이름', delPlQ: '「{n}」을(를) 삭제할까요?(곡과 스케이터는 라이브러리에 남습니다)',
  progSet: '이번 회차는 스케이터의 {p}를 틉니다', cycleSet: '1〜{n}번째를 반복합니다', cycleAll: '전체를 반복합니다', roundResetDone: '1회차(FP)로 돌아갔습니다',
  roundNext: '{n}회차: 스케이터는 {p}를 틉니다', deletedSk: '(삭제된 스케이터)', noSong: '곡 없음', noSongReg: '등록된 곡이 없습니다', deletedSong: '(삭제된 곡)',
  noPl: '재생목록이 없습니다', roundN: '{n}회차', emptyPl: '라이브러리의 「곡」이나 「스케이터」에서 추가하세요', noPlYet: '「새로 만들기」로 재생목록을 만들거나 라이브러리에서 추가하세요',
  allN: '전체 {n}', cycleLine: '여기까지 반복 ↑ · 아래는 반복하지 않음', dragTitle: '드래그해서 순서 바꾸기', numTitle: '여기까지의 합계 시간 표시', origLen: '원래 길이',
  cumTitle: '1번째부터 이 곡 끝까지(곡 간격 포함)', cum: '계 {d}', moveUp: '위로', moveDown: '아래로', removeFromPl: '재생목록에서 빼기',
  gapN: '곡 간격 {g}', limitN: '곡 끊기 {l}', including: '{x} 포함', oneRound: '1회차: {n}개·{d}', ofAll: '(전체 {n}개)',
  nowRest: '{n}번째가 끝날 때까지 {r} 남음·{w}{e}쯤 종료', ifPlay: '재생하면 ', sumPlaying: '{n}번째까지 {r} 남음 → {e}쯤 종료',
  shuffleNoCalc: '셔플 중에는 남은 시간을 계산하지 않습니다', shuffling: '셔플 중', fromTop: '지금 처음부터 재생하면 {e}쯤 {n}번째가 끝납니다',
  sumIdle: '{n}번째까지 {d} · 지금 틀면 {e}쯤 종료', cycleShort: '(반복 1〜{n})',
  dragSame: '{n}번째(원래 위치)', dragHere: '여기에 들어갑니다 → {n}번째', dragOrig: '원래 위치', dragTo: '→ {n}번째로', moved: '{a}번째 → {b}번째로 옮겼습니다',
  dropHere: '여기에 추가 → {n}번째', dropHint: '재생목록으로 끌어 놓기', andMore: '외 {n}개', quote: '‘{x}’', addedAtN: '‘{p}’의 {n}번째에 {x}을(를) 추가했습니다',
  pressPlay: '재생 버튼을 누르세요', nothingPlayable: '재생할 수 있는 곡이 없습니다', cantPlaySkip: '「{s}」을(를) 재생할 수 없어 건너뜁니다',
  noDataSkip: '「{s}」의 데이터를 찾을 수 없어 건너뜁니다', badFormat: '「{s}」은(는) 이 기기에서 재생할 수 없는 형식이라 건너뜁니다', recovered: '재생이 끊겨서 복구했습니다',
  stuckRecovered: '멈춰 있어서 복구했습니다', noTrack: '선택된 곡이 없습니다', npHint: '파일을 가져온 뒤 재생 버튼을 누르세요', nextIn: '{g} 후 다음',
  skNoSongSkip: '{n}은(는) 등록된 곡이 없어 건너뜁니다', songMissingSkip: '곡을 찾을 수 없어 건너뜁니다',
  endReached: '끝까지 재생했습니다. 재생 버튼으로 다음 회차를 시작합니다', readyNext: '다음 곡을 준비했습니다. 재생 버튼으로 시작합니다',
  rep0: '반복 안 함', rep1: '전체 반복(회차 계속)', rep2: '한 곡 반복',
  nextLabel: '다음', nextSoon: '곧', manualStart: '재생 버튼으로 시작',
  sayFree: '{n} 선수, 프리', sayShort: '{n} 선수, 쇼트',
  pressKey: '키를 누르세요…', unset: '미설정', change: '변경', resetDefault: '기본값으로',
  keysDesc: '「변경」을 누른 뒤 지정할 키를 누르세요(Shift·Ctrl·Alt 조합도 가능). Esc로 취소.',
  version: '버전', tutorial: '사용법(튜토리얼)', tutorialD: '예시를 사용해 모든 기능을 차례대로 설명합니다.', open: '열기', storage: '저장 공간',
  scanNow: '모든 곡 다시 확인', speakNote: '인터넷에 연결되어 있지 않으면 읽지 못할 수 있습니다.', speakTest: '읽기 테스트', presets: '추천 설정', beta: '시험판',
  storeUse: '사용 {u} / 남음 {f}', notPersist: '·저장 미고정', notPersistT: '저장이 고정되지 않았습니다. 앱으로 설치하면 곡 데이터가 잘 지워지지 않습니다.',
  updateReady: '새 버전이 있습니다. 재생이 끝나면 앱을 다시 여세요', noStorage: '이 브라우저에서는 저장 기능을 사용할 수 없습니다', toc: '목차', prev: '이전', next: '다음', finish: '끝내기',
  'ex.songA': '곡A', 'ex.songB': '곡B', 'ex.songC': '곡C', 'ex.songD': '곡D', 'ex.skA': '스케이터A', 'ex.skB': '스케이터B', 'ex.clubA': '클럽A', 'ex.clubB': '클럽B',
  'cat.play': '재생', 'cat.tracks': '곡 조정', 'cat.sound': '음질', 'cat.skate': '스케이트', 'cat.display': '표시', 'cat.keys': '키보드', 'cat.lang': '언어', 'cat.about': '정보',
  "set.convQ": "MP3 변환 음질", "set.convQ.d": "WMA·AIFF 등 그대로는 재생할 수 없는 곡을 MP3로 변환합니다. 「높음」은 256kbps(깨끗함), 「낮음」은 128kbps(용량 절반).", "opt.convQ.hi": "높음", "opt.convQ.lo": "낮음", "cv.row": "{k}→MP3 변환", "cv.rowT": "{k}은(는) 그대로 재생할 수 없습니다. 누르면 MP3로 변환합니다", "cv.ask": "{k} 곡이 {n}곡 있습니다. 그대로는 재생할 수 없습니다.\n\nMP3로 변환할까요? (음질: {q}. 설정의 「곡 조정」에서 바꿀 수 있습니다)", "cv.later": "나중에 변환하려면 곡 행의 「→MP3 변환」을 누르세요.", "cv.noFF": "변환 기능이 아직 준비되지 않았습니다. 인터넷에 연결된 상태에서 다시 시도하세요.", "cv.fail": "변환하지 못했습니다 {s}{e}", "cv.failN": "{n}곡은 변환하지 못했습니다({s}). 복사 방지가 걸린 곡이거나 파일이 손상되었을 수 있습니다.", "cv.done": "{n}곡을 MP3로 변환했습니다.", "cv.stop": "중지", "cv.prep": "변환 기능 준비 중… {p}%", "cv.starting": "변환을 시작하는 중…", "cv.now": "MP3로 변환 중 {n}/{m}", "cv.cantPlay": "‘{s}’은(는) {k}라서 재생할 수 없습니다. 곡 행의 「→MP3 변환」으로 변환하세요.", "cv.st.ready": "변환 기능: 준비 완료(오프라인에서도 사용 가능)", "cv.st.loading": "변환 기능: 내려받는 중… {p}%", "cv.st.error": "변환 기능: 내려받기 실패", "cv.st.none": "변환 기능: 아직 준비 안 됨(인터넷에 연결되면 자동 준비)", "cv.prepNow": "지금 준비", "cv.need": "변환이 필요한 곡: {n}곡", "cv.needNone": "변환이 필요한 곡이 없습니다", "cv.convAll": "모두 변환({n})", "sort.l": "정렬", "sort.asc": "가→하", "sort.desc": "하→가", "sort.added": "추가순", "sort.asc.t": "50음순(あ→ん) / 가나다순으로 정렬합니다", "sort.desc.t": "반대 순서(ん→あ)로 정렬합니다", "sort.added.t": "가져온 순서대로 정렬합니다", "yomi": "읽는 법(정렬용, 없어도 됨)", "yomiEx": "예: たなか はなこ", "link.btn": "가까운 스마트폰에서 가져오기", "link.btn.t": "스마트폰 화면의 색 격자를 카메라로 읽어 곡을 받습니다(Wi-Fi·인터넷 불필요)", "link.noMod": "받기 기능을 불러오지 못했습니다. 인터넷에 연결된 상태에서 앱을 한 번 다시 열어 주세요.", "link.done": "스마트폰에서 {n}곡을 가져왔습니다.", "set.smartSort": "스마트 정렬", "set.smartSort.d": "끔: 첫 글자만으로 정렬합니다(첫 글자가 같으면 추가한 순서). 켬: 첫 글자가 같으면 달라지는 부분까지 비교해 정렬합니다. 숫자도 2 → 10 순서가 됩니다.",
  "cat.backup": "백업 및 복원", "bk.exp": "내보내기(백업)", "bk.exp.d": "곡(음성 파일 포함)·스케이터·재생목록·설정을 하나의 파일로 묶습니다. 다른 기기에서 「복원」하면 지금과 똑같은 상태가 됩니다.", "bk.sum": "현재: 곡 {a}·스케이터 {b}명·재생목록 {c}", "bk.save": "파일로 저장", "bk.share": "다른 기기로 보내기", "bk.shareNo": "이 기기에서는 바로 보낼 수 없어 파일로 저장했습니다. Google 드라이브나 메신저 등으로 보내 주세요.", "bk.making": "파일을 만드는 중…", "bk.saved": "{f}({d})을(를) 다운로드 폴더에 저장했습니다.", "bk.sent": "{f}을(를) 보냈습니다.", "bk.imp": "복원하기", "bk.imp.d": "내보낸 파일(.otobako)을 읽어 그때와 똑같은 상태로 되돌립니다. 지금 이 기기에 있는 곡·스케이터·재생목록은 모두 바뀝니다.", "bk.pick": "파일 선택", "bk.bad": "오토바코 백업 파일이 아니거나 파일이 손상되었습니다.", "bk.confirm": "{date}에 만든 백업입니다.\n곡 {a}·스케이터 {b}명·재생목록 {c}\n\n이 기기의 데이터가 모두 바뀝니다. 복원할까요?", "bk.restoring": "복원 중… {n}/{m}곡", "bk.done": "복원했습니다. 다시 불러옵니다…", "bk.fail": "실패했습니다: {e}", "bk.space": "저장 공간이 부족할 수 있습니다(약 {d} 필요). 계속할까요?", "bk.empty": "아직 내보낼 데이터가 없습니다.", "bk.tip": "예: Chromebook에서는 파일 앱에서 Google 드라이브에 넣고, 휴대폰에서는 「파일 선택」으로 Google 드라이브의 파일을 고릅니다.",
  'set.autoNext': '자동 연속 재생', 'set.autoNext.d': '끄면 한 곡이 끝날 때마다 멈추고 다음 곡을 준비해 기다립니다. 재생 버튼으로 시작합니다.',
  'set.fadeIn': '페이드 인', 'set.fadeIn.d': '곡을 시작하거나 다시 재생할 때 소리를 점점 크게 합니다.', 'set.fadeInSec': '페이드 인 길이',
  'set.fadeOut': '페이드 아웃', 'set.fadeOut.d': '다음·이전·곡 전환·「곡 끊기」 때(일시정지는 바로 멈춥니다) 소리를 점점 줄인 뒤 바꿉니다.', 'set.fadeOutSec': '페이드 아웃 길이',
  'set.seekSec': '화살표 키 이동 초', 'set.seekSec.d': '← → 키로 뒤로/앞으로 이동하는 초입니다.',
  'set.trackVol': '곡별 음량 조정', 'set.trackVol.d': '켜면 곡 행에 「…」 버튼이 생겨 곡마다 ±12dB로 음량을 조정할 수 있습니다.',
  'set.silence': '무음 감지와 알림', 'set.silence.d': '곡 앞뒤의 긴 무음을 찾아 곡 행에 표시합니다. 표시를 누르면 무음을 건너뛸지 고를 수 있습니다.',
  'set.eqOn': '이퀄라이저', 'set.eqOn.d': '모든 곡의 음질(저음〜고음)을 한꺼번에 조정합니다.',
  'set.nextBig': '다음 사람 크게 표시', 'set.nextBig.d': '재생 바 위에 다음에 틀 스케이터와 곡을 크게 표시합니다.',
  'set.speak': '이름 읽어 주기', 'set.speak.d': '스케이터의 곡 앞에 「○○ 선수, 프리」라고 읽은 뒤 재생합니다. 인터넷 연결 중에만 사용할 수 있습니다.',
  'set.skin': '디자인', 'set.skin.d': '배치와 사용법은 같고 겉모습만 바뀝니다.',
  'set.glass': '유리 효과(B일 때)', 'set.glass.d': '"충실"은 가장자리에서 배경이 굴절돼 보입니다. 느리면 "가볍게"로 바꾸세요.', 'opt.glass.full': '충실', 'opt.glass.lite': '가볍게',
  'set.mode': '밝기', 'set.mode.d': '「자동」은 크롬북 설정을 따릅니다.',
  'set.accent': '강조 색상', 'set.accent.d': '디자인 B에서 버튼과 선택 색을 바꿉니다.',
  'set.fs': '글자 크기', 'set.fs.d': '앱 전체의 글자 크기를 바꿉니다.',
  'set.den': '목록 간격', 'set.den.d': '곡과 스케이터 행의 높이를 바꿉니다.',
  'set.btn': '버튼 크기', 'set.btn.d': '터치 조작은 「크게」, 마우스 위주는 「작게」를 추천합니다.',
  'set.libShow': '라이브러리 표시', 'set.libShow.d': '「재생목록만」으로 하면 오른쪽이 화면 가득 커지고, 라이브러리는 위 버튼으로 필요할 때만 엽니다.',
  'set.lang': '言語 / Language / 언어 / 語言', 'set.lang.d': '앱의 표시 언어를 고릅니다.', 'set.marquee': '긴 글자 흘려 표시', 'set.marquee.d': '잘린 곡 이름 등을 옆으로 흘려 전부 볼 수 있게 합니다. 재생 중인 곡과 다음 사람은 항상, 다른 행은 마우스를 올렸을 때 흐릅니다.', 'set.clock': '시계 표시', 'set.clock.d': '재생목록 위에 현재 시각을 초 단위까지 표시합니다.',
  'opt.seekSec.5': '5초', 'opt.seekSec.10': '10초', 'opt.seekSec.15': '15초', 'opt.skin.win': 'A', 'opt.skin.ios': 'B',
  'opt.mode.auto': '자동', 'opt.mode.light': '라이트', 'opt.mode.dark': '다크',
  'opt.fs.s': '작게', 'opt.fs.m': '보통', 'opt.fs.l': '크게', 'opt.fs.xl': '아주 크게',
  'opt.den.compact': '촘촘하게', 'opt.den.normal': '보통', 'opt.den.comfy': '넉넉하게',
  'opt.btn.l': '크게', 'opt.btn.s': '작게', 'opt.libShow.both': '나란히 표시', 'opt.libShow.pl': '재생목록만',
  'opt.lang.ja': '日本語', 'opt.lang.en': 'English', 'opt.lang.ko': '한국어', 'opt.lang.zht': '繁體中文', 'opt.lang.zhs': '简体中文',
  'opt.accent.blue': '파랑', 'opt.accent.indigo': '남색', 'opt.accent.purple': '보라', 'opt.accent.pink': '분홍', 'opt.accent.red': '빨강', 'opt.accent.orange': '주황', 'opt.accent.green': '초록', 'opt.accent.teal': '하늘색',
  'eqp.flat': '플랫', 'eqp.bass': '저음 강조', 'eqp.vocal': '목소리·고음 또렷하게', 'eqp.rink': '울림 줄이기(링크)', 'eqp.small': '작은 스피커',
  'act.play': '재생 / 일시정지', 'act.next': '다음 곡', 'act.prev': '이전 곡', 'act.fwd': '빨리 감기', 'act.back': '되감기', 'act.volUp': '음량 올리기', 'act.volDown': '음량 내리기', 'act.prog': 'FP / SP 전환'
}
};

/* 使い方(チュートリアル)。x.n は例の名前、x.sk / x.song は例の行 */
const TUT_I18N = {
ja: [
  {t: 'おとばこへようこそ', b: x => `
    <p>おとばこは、スケートの曲かけ用の音楽プレーヤーです。ネットがなくても使えます。</p>
    <p>この説明では、例として <b>${x.n.sa}・${x.n.sb}・${x.n.sc}・${x.n.sd}</b> と、<b>${x.n.ka}・${x.n.kb}</b> を使います。</p>
    <p>「次へ」で順番に進むか、下の目次から見たい項目を選んでください。説明中は、関係する場所が<span class="hlx">青く光り</span>ます。</p>
    <div class="toc"></div>`},
  {t: '1. 曲を取り込む', b: x => `
    <p>左側(ライブラリ)の右上にある<b>「操作」</b>を押すと、取り込みのボタンが出ます。</p>
    <ul><li><b>ファイルを取り込む</b>:${x.n.sa}・${x.n.sb}…を選びます。選ぶ画面の左側から <b>Googleドライブ・マイファイル・USBメモリ</b> を開けます。</li>
    <li><b>フォルダごと</b>:フォルダの中の曲をまとめて取り込みます。フォルダ名がそのまま<b>分類</b>になります。</li>
    <li>ファイルを画面にドラッグしても取り込めます。</li>
    <li><b>近くのスマホから取り込む</b>:「操作」のボタンを押して行先の分類を選び、出てきたQRをスマホのカメラで読み取ります。開いたページで曲を選んで「コードを表示する」を押し、スマホをChromebookのカメラに向けて立てかけると、画面の色のマス目から曲が届きます。Wi-Fiもネットも要りません。</li></ul>
    <p class="note">曲はこの端末の中に保存されるので、USBメモリを抜いても再生できます。同じ曲は二重に入りません。</p>`},
  {t: '2. 曲を整理する', b: x => `
    ${x.song(x.n.sa, '0:30')}${x.song(x.n.sb, '2:50')}
    <ul><li>曲は<b>分類ごと</b>にまとまっています。見出しを押すと開閉できます。上の<b>検索欄</b>で曲名を探せます。</li>
    <li>鉛筆ボタンで<b>曲名を変更</b>できます(例:「track01」→「${x.n.sa}」)。元のファイル名は変わりません。</li>
    <li>左側の「操作」にある<b>「並び順」</b>で、<b>あ→ん / ん→あ / 追加順</b>を切り替えられます。分類・曲・スケーターが並び替わります。漢字の名前は、スケーターの編集欄に<b>よみがな</b>を入れると50音順で並びます。設定の<b>「スマート並び替え」</b>をオンにすると、頭文字が同じ曲も違いが出るところまで見て並べます。</li>
    <li>分類を変えたい曲にチェックを入れ、「操作」の分類名欄に入力して<b>「分類する」</b>。ゴミ箱でアプリから削除できます。</li>
    <li>曲の頭や最後に長い無音があると、<b>「無音 ◯秒」</b>の印が出ます。押すと、無音を飛ばすかどうかを選べます。</li>
    <li>設定で「曲ごとの音量調整」をオンにすると、<b>「…」ボタン</b>で曲ごとに音量を変えられます。</li></ul>`},
  {t: '3. スケーターを登録する', b: x => `
    <p>上の切り替えを<b>「スケーター」</b>にして、「操作」→<b>「スケーター登録」</b>を押します。</p>
    <ol><li>名前に「${x.n.ka}」、クラブチームに「${x.n.ca}」と入力。</li>
    <li>「＋曲を追加…」から <b>${x.n.sa}</b> と <b>${x.n.sb}</b> を追加(何曲でも可)。</li>
    <li>${x.n.sa}の <span class="pg FP">FP</span>、${x.n.sb}の <span class="pg SP">SP</span> を押して決めます。最初に追加した曲は自動でFPになります。</li></ol>
    ${x.sk(x.n.ka, x.n.ca, 'FP', x.n.sa)}${x.sk(x.n.kb, x.n.cb, 'FP', x.n.sc)}
    <p class="note">${x.n.kb}のように <b>FPだけ</b>でもOKです。</p>`},
  {t: '4. クラブで絞り込む', b: x => `
    <ul><li>「操作」のクラブ欄で<b>${x.n.ca}</b>を選ぶと、${x.n.ca}の人だけ表示されます。</li>
    <li>そのまま「すべて」にチェック → <b>「リストへ追加」</b>で、${x.n.ca}全員をまとめてプレイリストに入れられます。</li>
    <li>名前の横にはいつもクラブ名が表示されます。</li></ul>`},
  {t: '5. プレイリストを作る', b: x => `
    <p>曲やスケーターにチェックを入れて<b>「リストへ追加」</b>(またはスケーターの「＋」)を押すと、右のプレイリストに入ります。チェックしたときは上に出るバーからも追加できます。</p>
    <p>例:${x.n.ka} → ${x.n.kb} → ${x.n.sd} の順に並べる</p>
    ${x.sk(x.n.ka, x.n.ca, 'FP', x.n.sa)}${x.sk(x.n.kb, x.n.cb, 'FP', x.n.sc)}${x.song(x.n.sd)}
    <ul><li>左にライブラリを開いているときは、曲やスケーターの行を右のプレイリストへ<b>ドラッグ＆ドロップ</b>しても追加できます。好きな位置に落とせます(タッチ操作のときは行を長押ししてから動かす)。チェックした複数をまとめて運ぶこともできます。</li><li>上の欄で<b>新規・名前変更・削除</b>ができ、プレイリストはいくつでも作れます。</li></ul>`},
  {t: '6. 並び替え・外す', b: x => `
    <ul><li>行をつかんで上下に<b>ドラッグ</b>します(タッチ操作のときは左端の ⠿ をつかむ)。入る場所に点線の枠が出て、「→ ◯番目へ」と表示されます。</li>
    <li><b>▲▼</b>ボタンでも1つずつ動かせます。<b>✕</b>でプレイリストから外します(曲そのものは消えません)。</li>
    <li>ドラッグ中に Esc キーを押すと、元の位置に戻ります。</li></ul>`},
  {t: '7. FPとSPの入れ替わり(巡)', b: x => `
    <p>プレイリストを最後まで流して先頭に戻ることを<b>「巡」</b>と呼びます。巡ごとに FP と SP が自動で入れ替わります。</p>
    <div class="ex-grid"><b>1巡目</b><span><span class="pg FP">FP</span> ${x.n.sa} → <span class="pg FP">FP</span> ${x.n.sc} → ${x.n.sd}</span>
    <b>2巡目</b><span><span class="pg SP">SP</span> ${x.n.sb} → <span class="pg FP">FP</span> ${x.n.sc} → ${x.n.sd}</span>
    <b>3巡目</b><span><span class="pg FP">FP</span> ${x.n.sa} → …(また交互)</span></div>
    <ul><li>${x.n.kb}はSPがないので、いつもFPを流します。</li>
    <li>上の <b>FP / SP</b> ボタンで、その巡に流す方を手動で変えられます。</li>
    <li>続けて次の巡を流すには、リピートを「全体」にします。</li></ul>`},
  {t: '8. 時間を見る・巡回する範囲', b: x => `
    <ul><li>プレイリストの上の行に、<b>合計時間と終了予定の時刻</b>がいつも出ています。</li>
    <li><b>「詳細」</b>を押すと、次の設定が出ます。
      <ul><li><b>1巡目へ戻す</b>:FPから始め直します。</li>
      <li><b>巡回 1〜◯番目</b>:例えば「2」にすると、${x.n.ka} → ${x.n.kb} だけを繰り返し、${x.n.sd}は流しません。</li>
      <li><b>1番目から◯番目までの合計</b>:その曲が終わる時刻がわかります(曲の番号を押しても指定できます)。</li></ul></li>
    <li>各行の「計」は、1番目からその曲の終わりまでの時間です。</li></ul>`},
  {t: '9. 再生の操作', b: x => `
    <ul><li>大きい丸で<b>再生/一時停止</b>。左右のボタンで<b>前へ・次へ(スキップ)</b>。</li>
    <li>シャッフル、リピート(なし → 全体 → 1曲)を切り替えられます。</li>
    <li>上の線で再生位置を動かせます。右端で音量を変えられます。</li>
    <li>プレイリストの行をダブルクリックすると、その曲から再生します。</li>
    <li>キーボード:Space で再生/停止、← → で戻す/進める、Shift+← → で前/次の曲(設定で変更できます)。</li>
    <li>設定で「次の人を大きく表示」をオンにすると、再生バーの上に次のスケーターが大きく出ます。</li></ul>`},
  {t: '10. 曲間と「曲切り」', b: x => `
    <ul><li><b>曲間</b>:曲が終わってから次の曲を流すまでの秒数です(0〜30秒)。待っている間に再生ボタンを押すと、すぐ次へ進みます。</li>
    <li><b>曲切り</b>:例えば「1:00」にすると、どの曲も1分たったら次へ進みます。「オフ」で最後まで流します。</li>
    <li>合計時間や終了時刻は、どちらも含めて計算されます。</li>
    <li>1曲ごとに止めたいときは、設定の「自動で連続再生」をオフにします。</li></ul>`},
  {t: '11. 設定', b: x => `
    <p>左下の<b>歯車ボタン</b>で設定を開きます。左の一覧からジャンルを選びます。</p>
    <ul><li><b>再生</b>:自動で連続再生、フェードイン/フェードアウト(秒数)、矢印キーで飛ばす秒数</li>
    <li><b>曲の調整</b>:曲ごとの音量調整、無音の検出と通知</li>
    <li><b>音質</b>:イコライザー(おすすめ設定あり)</li>
    <li><b>スケート</b>:次の人を大きく表示、名前の読み上げ(試験版)</li>
    <li><b>表示</b>:デザインA/B、ライト/ダーク、アクセントカラー、文字の大きさ、詰め具合、ボタンの大きさ、ライブラリの表示</li>
    <li><b>キーボード</b>:ショートカットの割り当て</li>
    <li><b>言語</b>:日本語・English・한국어・繁體中文・简体中文</li></ul>`},
  {t: '13. 練習運営と安全のために', b: x => `
    <p>貸切練習などで複数の人が見て操作するときは、<b>練習運営モード</b>が便利です(画面の盾ではなく、上の人型のアイコン、または設定の「練習運営」から開きます)。</p>
    <ul><li>いまの人と曲、<b>つぎ</b>の人と曲を大きく表示。終了予定の時刻と残り時間も見えます。</li>
    <li>再生・一時停止・次へ・前へ・<b>緊急停止</b>。次へ・前へ・FP/SPの切り替えは<b>2回押し</b>で実行(間違い防止)。</li>
    <li>モード中は、曲やプレイリストの編集・削除・取り込み・復元がロックされます。</li>
    <li>「直前の操作をもどす」と、操作の履歴で、あとから確認できます。</li></ul>
    <p><b>安全のしくみ</b>:バックアップは復元の前に中身を検査し、いまのデータを自動で保存してから置き換えます。同じ曲の二重取り込みは自動で防ぎ、設定の<b>診断</b>で状態の確認や修復ができます。</p>
    <p><b>そのほか</b>:1つの曲を<b>複数の分類</b>に入れられます(どこにも属さないものは未分類)。分類は<b>リスト</b>か<b>フォルダのアイコン</b>で表示でき、再生ボタンの<b>カウントダウン</b>とスケーターの<b>よみがな欄</b>は設定でオンにできます。</p>`},
  {t: '12. 困ったとき', b: x => `
    <ul><li>再生が途中で止まったら、自動でその位置からやり直します。再生できないファイルは飛ばします。</li>
    <li>取り込んだ曲・スケーター・プレイリストは<b>この端末の中</b>に保存されます。アプリを更新しても消えません。</li>
    <li>左下に「保存未固定」と出たら、アプリとしてインストールすると消えにくくなります。</li>
    <li>この説明は、いつでも左下の <b>?</b> ボタンで見られます。</li></ul>`}
],
en: [
  {t: 'Welcome to Otobaco', b: x => `
    <p>Otobaco is a music player for skating practice. It works without an internet connection.</p>
    <p>This guide uses <b>${x.n.sa}, ${x.n.sb}, ${x.n.sc}, ${x.n.sd}</b> and <b>${x.n.ka}, ${x.n.kb}</b> as examples.</p>
    <p>Use "Next" to go in order, or pick a topic below. The related part of the screen <span class="hlx">glows blue</span> while you read.</p>
    <div class="toc"></div>`},
  {t: '1. Import songs', b: x => `
    <p>Press <b>"Tools"</b> at the top right of the library (left side) to show the import buttons.</p>
    <ul><li><b>Import files</b>: choose ${x.n.sa}, ${x.n.sb}… <b>Google Drive, My files and USB drives</b> are on the left of the file picker.</li>
    <li><b>Import folder</b>: imports every song in a folder. The folder name becomes the <b>category</b>.</li>
    <li>You can also drag files onto the screen.</li>
    <li><b>Import from a nearby phone</b>: tap the button under “Actions”, choose a destination category, and scan the QR with the phone camera. Pick songs on the page that opens, tap “Show code”, and stand the phone facing the Chromebook camera — the songs arrive through the colored grid on the screen. No Wi-Fi or internet needed.</li></ul>
    <p class="note">Songs are stored on this device, so they still play after you unplug the USB drive. The same song is never imported twice.</p>`},
  {t: '2. Organize songs', b: x => `
    ${x.song(x.n.sa, '0:30')}${x.song(x.n.sb, '2:50')}
    <ul><li>Songs are grouped <b>by category</b>; tap a heading to fold it. Use the <b>search box</b> to find a title.</li>
    <li>The pencil button <b>renames</b> a song (e.g. "track01" → "${x.n.sa}"). The original file name is unchanged.</li>
    <li><b>Sort</b> under the left-hand “Actions” switches between <b>A→Z (あ→ん) / Z→A / Added order</b> for categories, songs and skaters. For kanji names, enter a <b>reading</b> in the skater’s edit box to sort by gojūon. Turning on <b>Smart sort</b> in Settings compares on to where names differ when the first characters match.</li>
    <li>Tick songs, type a category in "Tools" and press <b>"Set category"</b>. The trash button removes them from the app.</li>
    <li>Songs with long silence at the start or end get a <b>"Silence ○s"</b> mark. Tap it to choose whether to skip the silence.</li>
    <li>Turn on "Per-song volume" in Settings to adjust each song's volume with the <b>"…" button</b>.</li></ul>`},
  {t: '3. Register skaters', b: x => `
    <p>Switch the top toggle to <b>"Skaters"</b>, then press "Tools" → <b>"New skater"</b>.</p>
    <ol><li>Enter "${x.n.ka}" as the name and "${x.n.ca}" as the club.</li>
    <li>Add <b>${x.n.sa}</b> and <b>${x.n.sb}</b> from "+ Add a song…" (any number of songs).</li>
    <li>Press <span class="pg FP">FP</span> on ${x.n.sa} and <span class="pg SP">SP</span> on ${x.n.sb}. The first song you add becomes the FP automatically.</li></ol>
    ${x.sk(x.n.ka, x.n.ca, 'FP', x.n.sa)}${x.sk(x.n.kb, x.n.cb, 'FP', x.n.sc)}
    <p class="note">An <b>FP only</b> skater, like ${x.n.kb}, is fine too.</p>`},
  {t: '4. Filter by club', b: x => `
    <ul><li>Choose <b>${x.n.ca}</b> in the club menu in "Tools" to show only its members.</li>
    <li>Then tick "All" and press <b>"Add to list"</b> to add the whole club to the playlist.</li>
    <li>The club name is always shown next to each name.</li></ul>`},
  {t: '5. Build a playlist', b: x => `
    <p>Tick songs or skaters and press <b>"Add to list"</b> (or a skater's "+") to add them to the playlist on the right. When something is ticked, you can also use the bar that appears at the top.</p>
    <p>Example: ${x.n.ka} → ${x.n.kb} → ${x.n.sd}</p>
    ${x.sk(x.n.ka, x.n.ca, 'FP', x.n.sa)}${x.sk(x.n.kb, x.n.cb, 'FP', x.n.sc)}${x.song(x.n.sd)}
    <ul><li>While the library is open on the left, you can also <b>drag and drop</b> a song or skater row onto the playlist, at any position (on touch, press and hold the row first). Ticked rows move together.</li><li>Use the top row to create, rename or delete playlists. You can have as many as you like.</li></ul>`},
  {t: '6. Reorder and remove', b: x => `
    <ul><li><b>Drag</b> a row up or down (on touch screens, grab the ⠿ handle). A dashed box shows where it will land, with "→ position ○".</li>
    <li>The <b>▲▼</b> buttons move one step at a time. <b>✕</b> removes it from the playlist (the song itself stays).</li>
    <li>Press Esc while dragging to put it back.</li></ul>`},
  {t: '7. FP / SP rounds', b: x => `
    <p>Playing through to the end and wrapping to the top is one <b>"round"</b>. FP and SP swap automatically every round.</p>
    <div class="ex-grid"><b>Round 1</b><span><span class="pg FP">FP</span> ${x.n.sa} → <span class="pg FP">FP</span> ${x.n.sc} → ${x.n.sd}</span>
    <b>Round 2</b><span><span class="pg SP">SP</span> ${x.n.sb} → <span class="pg FP">FP</span> ${x.n.sc} → ${x.n.sd}</span>
    <b>Round 3</b><span><span class="pg FP">FP</span> ${x.n.sa} → … (alternating)</span></div>
    <ul><li>${x.n.kb} has no SP, so the FP always plays.</li>
    <li>Use the <b>FP / SP</b> buttons at the top to choose manually for the current round.</li>
    <li>To keep going into the next round, set repeat to "all".</li></ul>`},
  {t: '8. Times and loop range', b: x => `
    <ul><li>The row above the playlist always shows the <b>total time and the expected end time</b>.</li>
    <li>Press <b>"Details"</b> for more:
      <ul><li><b>Back to round 1</b>: start again from FP.</li>
      <li><b>Loop 1 – ○</b>: for example "2" repeats only ${x.n.ka} → ${x.n.kb} and skips ${x.n.sd}.</li>
      <li><b>Total from 1 to ○</b>: shows when that item will end (you can also tap a row number).</li></ul></li>
    <li>"Σ" on each row is the time from item 1 to the end of that song.</li></ul>`},
  {t: '9. Playback controls', b: x => `
    <ul><li>The big circle is <b>play / pause</b>; the buttons beside it are <b>previous / next (skip)</b>.</li>
    <li>Shuffle and repeat (off → all → one) can be switched.</li>
    <li>Drag the line at the top to seek. Change the volume at the right.</li>
    <li>Double-click a playlist row to play from there.</li>
    <li>Keyboard: Space plays/pauses, ← → seek, Shift+← → previous/next song (changeable in Settings).</li>
    <li>With "Show next skater large" on, the next skater appears in large text above the player.</li></ul>`},
  {t: '10. Gap and "Song cut"', b: x => `
    <ul><li><b>Gap</b>: seconds to wait after a song before the next one (0–30s). Press play while waiting to go on at once.</li>
    <li><b>Song cut</b>: for example "1:00" moves on after one minute of every song. "Off" plays to the end.</li>
    <li>Total and end times include both.</li>
    <li>To stop after every song, turn off "Continuous playback" in Settings.</li></ul>`},
  {t: '11. Settings', b: x => `
    <p>Open Settings with the <b>gear button</b> at the bottom left and pick a section on the left.</p>
    <ul><li><b>Playback</b>: continuous playback, fade in / fade out (seconds), arrow-key skip</li>
    <li><b>Songs</b>: per-song volume, silence detection</li>
    <li><b>Sound</b>: equalizer (with presets)</li>
    <li><b>Skating</b>: show next skater large, read names aloud (beta)</li>
    <li><b>Display</b>: design A/B, light/dark, accent color, text size, density, button size, library display</li>
    <li><b>Keyboard</b>: shortcut keys</li>
    <li><b>Language</b>: 日本語 · English · 한국어 · 繁體中文 · 简体中文</li></ul>`},
  {t: '13. Practice Mode & safety', b: x => `
    <p>When several people watch and operate during a rented-ice session, use <b>Practice Mode</b> (open it from the person icon at the top, or from Settings → Practice).</p>
    <ul><li>Shows the current skater and song, and the <b>next</b> one, in large type, plus the end time and time remaining.</li>
    <li>Play / pause / next / previous / <b>emergency stop</b>. Next, previous and FP/SP switching need a <b>double press</b> to prevent mistakes.</li>
    <li>While active, editing, deleting, importing and restoring are locked.</li>
    <li>Undo the last move, and review the operation history.</li></ul>
    <p><b>Safety</b>: restoring a backup first checks the file, saves your current data automatically, then replaces it. Duplicate imports are prevented, and <b>Diagnostics</b> in Settings can check and repair the data.</p>
    <p><b>Also</b>: a song can belong to <b>several categories</b> (none = Uncategorized). Categories can be shown as a <b>list</b> or <b>folder icons</b>. A <b>countdown</b> before play and a skater <b>reading field</b> can be turned on in Settings.</p>`},
  {t: '12. Troubleshooting', b: x => `
    <ul><li>If playback stops unexpectedly, it resumes from the same spot automatically. Files that cannot be played are skipped.</li>
    <li>Songs, skaters and playlists are saved <b>on this device</b>. Updating the app does not remove them.</li>
    <li>If "not persistent" appears at the bottom left, installing the app makes data less likely to be removed.</li>
    <li>You can open this guide any time with the <b>?</b> button at the bottom left.</li></ul>`}
],
ko: [
  {t: '오토바코에 오신 것을 환영합니다', b: x => `
    <p>오토바코는 스케이트 곡 틀기용 음악 플레이어입니다. 인터넷이 없어도 사용할 수 있습니다.</p>
    <p>이 설명에서는 예시로 <b>${x.n.sa}·${x.n.sb}·${x.n.sc}·${x.n.sd}</b>와 <b>${x.n.ka}·${x.n.kb}</b>를 사용합니다.</p>
    <p>「다음」으로 차례대로 보거나, 아래 목차에서 보고 싶은 항목을 고르세요. 설명 중에는 관련된 곳이 <span class="hlx">파랗게 빛납니다</span>.</p>
    <div class="toc"></div>`},
  {t: '1. 곡 가져오기', b: x => `
    <p>왼쪽(라이브러리) 오른쪽 위의 <b>「도구」</b>를 누르면 가져오기 버튼이 나옵니다.</p>
    <ul><li><b>파일 가져오기</b>: ${x.n.sa}·${x.n.sb}…를 고릅니다. 선택 화면 왼쪽에서 <b>Google 드라이브·내 파일·USB</b>를 열 수 있습니다.</li>
    <li><b>폴더째로</b>: 폴더 안의 곡을 한꺼번에 가져옵니다. 폴더 이름이 그대로 <b>분류</b>가 됩니다.</li>
    <li>파일을 화면에 끌어다 놓아도 가져올 수 있습니다.</li>
    <li><b>가까운 스마트폰에서 가져오기</b>: 「조작」의 버튼을 누르고 저장할 분류를 고른 뒤, 나온 QR을 스마트폰 카메라로 읽습니다. 열린 페이지에서 곡을 골라 「코드 표시」를 누르고 스마트폰을 Chromebook 카메라를 향해 세워 두면, 화면의 색 격자로 곡이 전송됩니다. Wi-Fi·인터넷이 필요 없습니다.</li></ul>
    <p class="note">곡은 이 기기 안에 저장되므로 USB를 빼도 재생할 수 있습니다. 같은 곡은 두 번 들어가지 않습니다.</p>`},
  {t: '2. 곡 정리하기', b: x => `
    ${x.song(x.n.sa, '0:30')}${x.song(x.n.sb, '2:50')}
    <ul><li>곡은 <b>분류별</b>로 묶여 있습니다. 제목을 누르면 접고 펼 수 있습니다. 위의 <b>검색창</b>으로 곡을 찾을 수 있습니다.</li>
    <li>연필 버튼으로 <b>곡 이름을 바꿀</b> 수 있습니다(예: 「track01」→「${x.n.sa}」). 원래 파일 이름은 바뀌지 않습니다.</li>
    <li>왼쪽 「조작」의 <b>「정렬」</b>에서 <b>가→하 / 하→가 / 추가순</b>을 바꿀 수 있습니다. 분류·곡·스케이터가 정렬됩니다. 한자 이름은 스케이터 편집란에 <b>읽는 법</b>을 넣으면 50음순으로 정렬됩니다. 설정의 <b>「스마트 정렬」</b>을 켜면 첫 글자가 같은 곡도 달라지는 부분까지 비교해 정렬합니다.</li>
    <li>분류를 바꿀 곡을 체크하고 「도구」의 분류 이름 칸에 입력한 뒤 <b>「분류하기」</b>. 휴지통으로 앱에서 삭제할 수 있습니다.</li>
    <li>곡 앞이나 끝에 긴 무음이 있으면 <b>「무음 ○초」</b> 표시가 나옵니다. 누르면 무음을 건너뛸지 고를 수 있습니다.</li>
    <li>설정에서 「곡별 음량 조정」을 켜면 <b>「…」 버튼</b>으로 곡마다 음량을 바꿀 수 있습니다.</li></ul>`},
  {t: '3. 스케이터 등록하기', b: x => `
    <p>위의 전환을 <b>「스케이터」</b>로 하고 「도구」→<b>「스케이터 등록」</b>을 누릅니다.</p>
    <ol><li>이름에 「${x.n.ka}」, 클럽에 「${x.n.ca}」를 입력합니다.</li>
    <li>「＋ 곡 추가…」에서 <b>${x.n.sa}</b>와 <b>${x.n.sb}</b>를 추가합니다(몇 곡이든 가능).</li>
    <li>${x.n.sa}의 <span class="pg FP">FP</span>, ${x.n.sb}의 <span class="pg SP">SP</span>를 눌러 정합니다. 처음 추가한 곡은 자동으로 FP가 됩니다.</li></ol>
    ${x.sk(x.n.ka, x.n.ca, 'FP', x.n.sa)}${x.sk(x.n.kb, x.n.cb, 'FP', x.n.sc)}
    <p class="note">${x.n.kb}처럼 <b>FP만</b> 있어도 괜찮습니다.</p>`},
  {t: '4. 클럽으로 좁히기', b: x => `
    <ul><li>「도구」의 클럽 칸에서 <b>${x.n.ca}</b>를 고르면 ${x.n.ca} 사람만 표시됩니다.</li>
    <li>그대로 「모두」를 체크 → <b>「목록에 추가」</b>로 ${x.n.ca} 전원을 한꺼번에 재생목록에 넣을 수 있습니다.</li>
    <li>이름 옆에는 항상 클럽 이름이 표시됩니다.</li></ul>`},
  {t: '5. 재생목록 만들기', b: x => `
    <p>곡이나 스케이터를 체크하고 <b>「목록에 추가」</b>(또는 스케이터의 「＋」)를 누르면 오른쪽 재생목록에 들어갑니다. 체크하면 위에 나오는 바에서도 추가할 수 있습니다.</p>
    <p>예: ${x.n.ka} → ${x.n.kb} → ${x.n.sd} 순서로 놓기</p>
    ${x.sk(x.n.ka, x.n.ca, 'FP', x.n.sa)}${x.sk(x.n.kb, x.n.cb, 'FP', x.n.sc)}${x.song(x.n.sd)}
    <ul><li>왼쪽에 라이브러리가 열려 있을 때는 곡이나 스케이터 행을 오른쪽 재생목록으로 <b>끌어 놓기</b>해서 원하는 위치에 추가할 수도 있습니다(터치 조작에서는 행을 길게 누른 뒤 움직임). 체크한 여러 개를 한꺼번에 옮길 수도 있습니다.</li><li>위 칸에서 <b>새로 만들기·이름 변경·삭제</b>를 할 수 있고, 재생목록은 몇 개든 만들 수 있습니다.</li></ul>`},
  {t: '6. 순서 바꾸기·빼기', b: x => `
    <ul><li>행을 잡고 위아래로 <b>드래그</b>합니다(터치 조작일 때는 왼쪽 끝의 ⠿를 잡습니다). 들어갈 곳에 점선 상자가 나오고 「→ ○번째로」가 표시됩니다.</li>
    <li><b>▲▼</b> 버튼으로 한 칸씩 옮길 수도 있습니다. <b>✕</b>로 재생목록에서 뺍니다(곡 자체는 지워지지 않습니다).</li>
    <li>드래그 중에 Esc 키를 누르면 원래 위치로 돌아갑니다.</li></ul>`},
  {t: '7. FP와 SP 바뀜(회차)', b: x => `
    <p>재생목록을 끝까지 틀고 처음으로 돌아오는 것을 <b>「회차」</b>라고 합니다. 회차마다 FP와 SP가 자동으로 바뀝니다.</p>
    <div class="ex-grid"><b>1회차</b><span><span class="pg FP">FP</span> ${x.n.sa} → <span class="pg FP">FP</span> ${x.n.sc} → ${x.n.sd}</span>
    <b>2회차</b><span><span class="pg SP">SP</span> ${x.n.sb} → <span class="pg FP">FP</span> ${x.n.sc} → ${x.n.sd}</span>
    <b>3회차</b><span><span class="pg FP">FP</span> ${x.n.sa} → …(다시 번갈아)</span></div>
    <ul><li>${x.n.kb}는 SP가 없어서 항상 FP를 틉니다.</li>
    <li>위의 <b>FP / SP</b> 버튼으로 그 회차에 틀 곡을 직접 바꿀 수 있습니다.</li>
    <li>다음 회차까지 이어서 틀려면 반복을 「전체」로 합니다.</li></ul>`},
  {t: '8. 시간 보기·반복 범위', b: x => `
    <ul><li>재생목록 위 행에 <b>합계 시간과 종료 예정 시각</b>이 항상 나와 있습니다.</li>
    <li><b>「자세히」</b>를 누르면 다음 설정이 나옵니다.
      <ul><li><b>1회차로</b>: FP부터 다시 시작합니다.</li>
      <li><b>반복 1〜○번째</b>: 예를 들어 「2」로 하면 ${x.n.ka} → ${x.n.kb}만 반복하고 ${x.n.sd}는 틀지 않습니다.</li>
      <li><b>1번째부터 ○번째까지 합계</b>: 그 곡이 끝나는 시각을 알 수 있습니다(곡 번호를 눌러도 지정할 수 있습니다).</li></ul></li>
    <li>각 행의 「계」는 1번째부터 그 곡 끝까지의 시간입니다.</li></ul>`},
  {t: '9. 재생 조작', b: x => `
    <ul><li>큰 원으로 <b>재생/일시정지</b>. 양옆 버튼으로 <b>이전·다음(건너뛰기)</b>.</li>
    <li>셔플, 반복(안 함 → 전체 → 한 곡)을 바꿀 수 있습니다.</li>
    <li>위의 선으로 재생 위치를 옮길 수 있습니다. 오른쪽 끝에서 음량을 바꿉니다.</li>
    <li>재생목록 행을 더블클릭하면 그 곡부터 재생합니다.</li>
    <li>키보드: Space로 재생/정지, ← →로 뒤로/앞으로, Shift+← →로 이전/다음 곡(설정에서 바꿀 수 있습니다).</li>
    <li>설정에서 「다음 사람 크게 표시」를 켜면 재생 바 위에 다음 스케이터가 크게 나옵니다.</li></ul>`},
  {t: '10. 곡 간격과 「곡 끊기」', b: x => `
    <ul><li><b>곡 간격</b>: 곡이 끝나고 다음 곡을 틀 때까지의 초입니다(0〜30초). 기다리는 동안 재생 버튼을 누르면 바로 다음으로 넘어갑니다.</li>
    <li><b>곡 끊기</b>: 예를 들어 「1:00」으로 하면 모든 곡이 1분 지나면 다음으로 넘어갑니다. 「끄기」면 끝까지 틉니다.</li>
    <li>합계 시간과 종료 시각은 둘 다 포함해서 계산됩니다.</li>
    <li>한 곡마다 멈추고 싶으면 설정의 「자동 연속 재생」을 끕니다.</li></ul>`},
  {t: '11. 설정', b: x => `
    <p>왼쪽 아래의 <b>톱니바퀴 버튼</b>으로 설정을 엽니다. 왼쪽 목록에서 분야를 고릅니다.</p>
    <ul><li><b>재생</b>: 자동 연속 재생, 페이드 인/아웃(초), 화살표 키 이동 초</li>
    <li><b>곡 조정</b>: 곡별 음량 조정, 무음 감지와 알림</li>
    <li><b>음질</b>: 이퀄라이저(추천 설정 있음)</li>
    <li><b>스케이트</b>: 다음 사람 크게 표시, 이름 읽어 주기(시험판)</li>
    <li><b>표시</b>: 디자인 A/B, 라이트/다크, 강조 색상, 글자 크기, 목록 간격, 버튼 크기, 라이브러리 표시</li>
    <li><b>키보드</b>: 단축키 지정</li>
    <li><b>언어</b>: 日本語·English·한국어·繁體中文·简体中文</li></ul>`},
  {t: '13. 연습 운영과 안전', b: x => `
    <p>대여 연습처럼 여러 사람이 보고 조작할 때는 <b>연습 운영 모드</b>가 편리합니다(위쪽 사람 아이콘 또는 설정의 "연습 운영"에서 엽니다).</p>
    <ul><li>현재 사람과 곡, <b>다음</b> 사람과 곡을 크게 표시하고 종료 예정 시각과 남은 시간도 보입니다.</li>
    <li>재생·일시정지·다음·이전·<b>긴급 정지</b>. 다음·이전·FP/SP 전환은 실수 방지를 위해 <b>두 번 눌러야</b> 실행됩니다.</li>
    <li>모드 중에는 편집·삭제·가져오기·복원이 잠깁니다.</li>
    <li>직전 조작 되돌리기와 조작 기록 확인이 가능합니다.</li></ul>
    <p><b>안전 장치</b>: 백업 복원은 먼저 파일을 검사하고 현재 데이터를 자동 저장한 뒤 교체합니다. 같은 곡의 중복 가져오기는 자동으로 막고, 설정의 <b>진단</b>에서 상태 확인과 복구가 가능합니다.</p>
    <p><b>기타</b>: 한 곡을 <b>여러 분류</b>에 넣을 수 있습니다(없으면 미분류). 분류는 <b>목록</b> 또는 <b>폴더 아이콘</b>으로 표시할 수 있고, 재생 <b>카운트다운</b>과 스케이터 <b>읽기 칸</b>은 설정에서 켤 수 있습니다.</p>`},
  {t: '12. 곤란할 때', b: x => `
    <ul><li>재생이 도중에 멈추면 자동으로 그 위치부터 다시 재생합니다. 재생할 수 없는 파일은 건너뜁니다.</li>
    <li>가져온 곡·스케이터·재생목록은 <b>이 기기 안</b>에 저장됩니다. 앱을 업데이트해도 지워지지 않습니다.</li>
    <li>왼쪽 아래에 「저장 미고정」이 나오면 앱으로 설치하면 잘 지워지지 않습니다.</li>
    <li>이 설명은 언제든 왼쪽 아래의 <b>?</b> 버튼으로 볼 수 있습니다.</li></ul>`}
]
};

I18N.zht = {
  'link.dest': '選擇存放位置',
  'link.destD': '請選擇收到的歌曲要放入的分類。',
  'link.destNew': '＋ 建立新分類…',
  'link.destNewQ': '新分類的名稱',
  'link.toDest': ' → 已放入「{c}」',
  'link.choose': '從手機接收',
  'link.wifi': '透過 Wi-Fi 接收',
  'link.wifiD': '速度快。手機與 Chromebook 需連到同一個 Wi-Fi(或網路共享)。',
  'link.opt': '開始接收',
  'link.optD': '顯示 QR 碼並啟動相機。讀取手機上的彩色方格,不需 Wi-Fi 或網路。',
  'err.generic': '發生未預期的錯誤。資料已保留。若持續發生,請查看設定中的「診斷」。',
  'db.blocked': '另一個分頁已開啟 Otobaco,請關閉該分頁。',
  'imp.stop': '中止',
  'imp.now': '匯入中 {n} / {m}',
  'imp.empty': '檔案是空的',
  'imp.verify': '儲存後驗證失敗',
  'imp.quota': '儲存空間不足',
  'imp.sameName': '名稱相同但內容不同(登錄為另一首)',
  'imp.unreadable': '無法讀取長度(檔案可能已損壞)',
  'imp.cancelled': '已中止匯入。',
  'imp.failedN': ' / 失敗 {n} 件',
  'imp.report': '匯入結果',
  'imp.summary': '新增 {a} 首 / 重複略過 {b} 首 / 失敗 {c} 首',
  'imp.failedH': '失敗的檔案',
  'imp.warnH': '需要確認的檔案',
  'op.import': '匯入歌曲({n} 首)',
  'store.low': '儲存空間所剩不多。請整理不需要的歌曲或先備份。',
  'store.lowShort': '不足',
  'catBack': '返回分類列表',
  'catCleared': '已將 {n} 首移至未分類',
  'catRemoved': '已從 {n} 首移除分類「{c}」',
  'delPlaying': '包含正在播放的歌曲,刪除後播放會停止。',
  'op.delSongs': '刪除歌曲({n} 首)',
  'op.prog': '切換為 {p}',
  'op.round': '第 {n} 輪({p})',
  'op.next': '下一首',
  'op.prev': '上一首',
  'op.play': '播放',
  'op.pause': '暫停',
  'cd.msg': '{n}',
  'op.cd': '開始倒數({n} 秒)',
  'op.cdCancel': '取消倒數',
  'cd.cancelled': '已取消開始播放',
  'op.stop': '緊急停止',
  'prac.stopped': '已停止',
  'pw.paused': '播放意外停止。要繼續播放嗎?',
  'pw.dev': '音訊輸出裝置已變更。',
  'pw.resume': '繼續播放',
  'prac.locked': '練習運營模式中無法編輯(可在設定中解除鎖定)',
  'prac.needPl': '請選擇有歌曲的播放清單',
  'op.pracStart': '開始練習運營模式({p})',
  'op.pracEnd': '結束練習運營模式',
  'prac.title': '練習運營模式',
  'prac.btnT': '練習運營模式(大字顯示)',
  'prac.chip': '練習中',
  'prac.endAt': '預計結束',
  'prac.elapsed': '已經過',
  'prac.min2': '縮小',
  'prac.exit': '結束',
  'prac.endQ': '要結束練習運營模式嗎?(不會停止播放)',
  'prac.ended': '已結束練習運營模式({m} 分鐘)',
  'prac.now': '目前',
  'prac.next': '下一位',
  'prac.prev': '上一首',
  'prac.nextB': '下一首',
  'prac.stop': '緊急停止',
  'prac.undo': '復原上一步',
  'prac.undone': '已復原',
  'prac.noUndo': '沒有可復原的操作',
  'prac.log': '操作紀錄',
  'op.undo': '復原了上一步',
  'prac.again': '再按一次',
  'prac.rest': '剩餘 {r}',
  'prac.total': '總長 {r}',
  'prac.cycle': '循環到第 {n} 個(共 {m})',
  'prac.gap': '曲間 {g}',
  'prac.autoOn': '自動連續播放 開',
  'prac.autoOff': '自動連續播放 關',
  'prac.shuffleOn': '隨機播放中',
  'prac.notYet': '尚未播放',
  'prac.pressPlay': '按播放鍵開始',
  'prac.cancelCd': '取消',
  'prac.pause': '暫停',
  'prac.play': '播放',
  'prac.start': '練習運營模式',
  'prac.start.d': '以遠處也看得清楚的大字顯示來運營練習。為避免誤操作,編輯會被鎖定。',
  'prac.go': '開始',
  'prac.show': '回到畫面',
  'prac.hist': '最近的練習',
  'prac.min': '{n} 分鐘',
  'prac.ops': '操作 {n} 次',
  'diag.loading': '檢查中…',
  'set.cdSec': '秒數',
  'diag.ver': '版本',
  'diag.schema': '資料格式',
  'diag.browser': '瀏覽器',
  'diag.storage': '儲存空間',
  'diag.storageV': '已用 {u}MB / 上限 {q}MB / 剩餘 {f}MB',
  'diag.persist': '資料保護',
  'diag.yes': '已固定',
  'diag.no': '未固定(瀏覽器可能清除)',
  'diag.db': '資料庫',
  'diag.open': '已連線',
  'diag.closed': '未連線',
  'diag.counts': '數量',
  'diag.integ': '資料完整性',
  'diag.ok': '正常',
  'diag.integBad': '缺音訊的歌曲 {a} / 孤立音訊 {b} / 失效參照 {c}',
  'diag.sw': '離線支援',
  'diag.swOn': '已啟用',
  'diag.swOff': '尚未套用(重新載入後啟用)',
  'diag.swNo': '不支援',
  'diag.offline': '離線用檔案',
  'diag.offlineBad': '缺少:{x}',
  'diag.audio': '音訊輸出',
  'diag.outputs': '輸出裝置 {n} 個',
  'diag.lastbk': '上次備份',
  'diag.conv': '轉換功能',
  'diag.errors': '最近的錯誤',
  'diag.noErr': '沒有錯誤紀錄。',
  'diag.rerun': '重新檢查',
  'diag.repair': '修復資料',
  'diag.export': '匯出診斷資訊',
  'diag.clear': '清除錯誤紀錄',
  'diag.rebuild': '重新取得離線檔案',
  'diag.privacy': '診斷資訊不含曲名、檔名或音訊。',
  'diag.exported': '已匯出',
  'diag.repairQ': '將整理缺音訊的歌曲、孤立音訊與失效參照,可播放的歌曲不會被刪除。要執行嗎?',
  'diag.repaired': '已修復(孤立 {a} / 選手 {b} / 播放清單 {c})',
  'diag.needNet': '請先連上網路',
  'diag.rebuildQ': '將清除並重新下載離線檔案,歌曲資料不受影響。',
  'bk.never': '尚未備份',
  'bk.last': '上次備份:{d}({n} 天前)',
  'bk.sum2': '歌曲 {a} / 選手 {b} / 播放清單 {c} / 約 {d}',
  'bk.check': '檢查檔案',
  'bk.cancel': '中止',
  'bk.v.layout': '檔案結構不正確',
  'bk.v.dup': '音訊重複',
  'bk.v.total': '檔案大小不符(可能被截斷)',
  'bk.v.noFile': '有 {n} 首歌曲缺少音訊',
  'bk.v.hash': '有 {n} 個音訊內容已損壞',
  'bk.verifying': '檢查中 {n} / {m}',
  'bk.invalid': '此檔案無法使用:{x}',
  'bk.valid': '沒有問題(歌曲 {a} / 選手 {b} / 播放清單 {c})。目前資料未變更。',
  'bk.cancelled': '已中止,目前資料未變更。',
  'bk.newer': '此檔案由較新版本建立,請先更新 App。',
  'bk.confirm2': '將以 {date} 的備份(歌曲 {a} / 選手 {b} / 播放清單 {c})取代。\n\n目前資料(歌曲 {A} / 選手 {B} / 播放清單 {C})將被取代。',
  'bk.autoNote': '還原前會自動備份目前資料(會下載檔案)。',
  'bk.autoMaking': '正在建立還原前備份…',
  'bk.autoFail': '還原前備份失敗,未進行還原。',
  'bk.writing': '寫入中…',
  'bk.failSafe': '無法還原,原有資料未變更。({e})',
  'bk.done2': '已還原,數量一致(歌曲 {b} / 選手 {d} / 播放清單 {f})。',
  'bk.doneDiff': '已還原,但數量與檔案不同(歌曲 {a}→{b} / 選手 {c}→{d} / 播放清單 {e}→{f})。',
  'bk.remind': '已 {n} 天未備份,可在設定中備份。',
  'cv.tooBig': '檔案太大無法轉換(上限 400MB)',
  'cv.sizes': '({a} → {b})',
  'cv.cancelled': '中止 {n} 個(保留原檔)',
  'net.off': '離線',
  'net.offT': '未連線。播放與編輯仍可使用。',
  'ver.mixed': '偵測到檔案版本混雜。若重新載入無效,請在診斷中執行「重新取得離線檔案」。',
  'integ.warn': '發現 {n} 處資料不一致,可在設定的「診斷」中修復。',
  'upd.msg': '有新版本。',
  'upd.now': '立即更新',
  'upd.later': '稍後',
  'upd.confirmPlaying': '正在播放或練習中,更新會停止播放。要更新嗎?',
  'sw.prepFail': '離線準備尚未完成,請在連線狀態下重新載入。',
  'setCatT': '為選取的歌曲加入分類(可屬於多個分類)',
  'unsetCat': '移除分類',
  'unsetCatT': '將輸入的分類從選取的歌曲移除(都沒有則為未分類)',
  'act.stop': '緊急停止',
  'cat.prac': '練習運營',
  'cat.diag': '診斷',
  'set.yomiOn': '選手讀音欄',
  'set.yomiOn.d': '關閉後,已輸入的讀音仍會用於排序。',
  'set.cdOn': '播放前倒數',
  'set.cdOn.d': '僅在由停止狀態按播放鍵時有效,自動換曲與曲切不會倒數。',
  'set.cdSec.d': '',
  'set.catView': '分類顯示方式',
  'set.catView.d': '以清單或資料夾圖示並排顯示。',
  'set.catIcon': '資料夾圖示大小',
  'set.catIcon.d': '',
  'set.pracLock': '練習運營模式中鎖定編輯',
  'set.pracLock.d': '防止修改、刪除、匯入與還原。',
  'set.pracConfirm': '練習運營模式中按兩次確認',
  'set.pracConfirm.d': '誤按下一首、上一首與 FP/SP 切換時不會立即執行。',
  'set.bkAuto': '還原前自動備份',
  'set.bkAuto.d': '即使還原出錯,也能回到原本的資料。',
  'set.bkRemind': '備份提醒',
  'set.bkRemind.d': '距上次備份超過指定天數時,啟動時提醒。',
  'set.updMode': 'App 更新',
  'set.updMode.d': '「詢問」會通知新版本;「自動」僅在未播放或練習時切換。',
  'opt.cdSec.3': '3 秒',
  'opt.cdSec.5': '5 秒',
  'opt.cdSec.10': '10 秒',
  'opt.catView.list': '清單',
  'opt.catView.icon': '圖示',
  'opt.catIcon.s': '小',
  'opt.catIcon.m': '中',
  'opt.catIcon.l': '大',
  'opt.bkRemind.0': '不提醒',
  'opt.bkRemind.7': '7 天',
  'opt.bkRemind.14': '14 天',
  'opt.bkRemind.30': '30 天',
  'opt.updMode.ask': '詢問',
  'opt.updMode.auto': '自動',
  appName: 'Otobaco 音樂盒', songs: '歌曲', skaters: '選手', library: '曲庫', playlist: '播放清單',
  searchSong: '搜尋歌曲', searchName: '搜尋姓名', ops: '操作', opsTitle: '開啟匯入、分類、新增等操作',
  addToList: '新增到列表', add: '新增', clearSel: '取消選擇', importFiles: '匯入檔案', importFilesT: '選擇音訊檔案匯入(也可從 Google 雲端硬碟和 USB 隨身碟匯入)',
  importDir: '匯入資料夾', importDirT: '匯入整個資料夾(資料夾名稱將成為分類)', foldAll: '摺疊/展開分類', foldT: '摺疊或展開所有分類',
  selectAll: '全選', selectAllShown: '選擇所有顯示項', all: '全部', allBtn: '全部', catName: '分類名稱', setCat: '設為分類', addToPlTitle: '新增到播放清單',
  delSelT: '刪除所選歌曲', skNew: '登記選手', addSkToPlT: '將所選選手新增到播放清單', helpT: '使用說明(教程)', settings: '設定',
  libOpenT: '開啟/關閉曲庫', choosePl: '選擇播放清單', new: '新建', newPlT: '新建播放清單', rename: '重新命名', delPlT: '刪除播放清單',
  playFromTop: '從頭播放', progT: '本輪為選手播放的曲目', roundT: '每次播放到最後回到開頭時,FP 和 SP 會互換。沒有 SP 的選手播放 FP。',
  details: '詳細', detT: '開啟迴圈範圍和總時長設定', roundReset: '回到第1輪', cycleFrom: '迴圈 1〜', cycleTo: '首', uptoFrom: '從第1首到', uptoTo: '首的總時長',
  editTitle: '編輯歌名', shuffle: '隨機播放', prevT: '上一首', playPause: '播放/暫停', nextT: '下一首(跳過)', gap: '間隔', gapT: '一首歌結束後等待多少秒再播放下一首',
  limit: '切歌', limitT: '超過這個時間就切到下一首(關閉則播放到最後)', volume: '音量', position: '播放位置', dropHere: '把音訊檔案拖放到這裡',
  secN: '{n}秒', off: '關', uncat: '未分類', noAudio: '沒有找到音訊檔案', saveFail: '無法儲存(請檢查剩餘空間)',
  imported: '已匯入{n}首', importedSkip: '(其中{n}首已匯入過)', renamed: '歌名已改為「{v}」',
  scanRunning: '正在檢查靜音…(剩餘{n}首)', scanFound: '有靜音的歌曲:{n}首',
  silMsg: '歌曲開頭有 {h}秒、結尾有 {e}秒 的靜音。', silAsk: '播放時跳過靜音嗎?(原檔案不會改變)', silNowCut: '目前會跳過靜音播放。',
  silCut: '跳過靜音', silKeep: '照常播放', silCutDone: '將跳過靜音播放', silKeepDone: '靜音也照常播放',
  silCutting: '正在跳過靜音(點選更改)', silCutShort: '已剪靜音', silKept: '保留靜音(點選更改)', silFoundT: '有靜音(點選選擇)', silShort: '靜音 {s}秒',
  trackVolT: '這首歌的音量', reset: '重置', allCats: '所有分類({n})', countSongs: '{n}首・{d}', noMatchSong: '沒有符合的歌曲',
  emptyLib: '請點選曲庫右上角的「操作」→「匯入檔案」選擇音訊檔案。<br>在選擇介面的左側可以開啟 Google 雲端硬碟、我的檔案和 USB 隨身碟。<br>使用說明請點左下角的 ? 按鈕。',
  selCat: '選擇這個分類的全部歌曲', select: '選擇', unplayable: '無法播放?', playThis: '播放這首歌', selSongs: '已選擇{n}首', selSk: '已選擇{n}人',
  needSelSong: '請先選擇歌曲', needCat: '請輸入分類名稱', catSet: '已將{n}首歌歸入「{c}」', plDefault: '播放清單{n}',
  addedTo: '已將{x}新增到「{p}」', nSongs: '{n}首', delSongsQ: '要從應用程式中刪除所選的{n}首歌嗎?原檔案不會被刪除。',
  allClubs: '所有俱樂部({n}人)', nPeople: '{n}人', noClub: '未登記俱樂部', notSet: '未設定', none: '無', close: '關閉', skEdit: '登記/編輯歌曲',
  name: '姓名', club: '俱樂部', clubEx: '例:○○花滑俱樂部', setFP: '設為 FP', setSP: '設為 SP', removeFromSk: '從這位選手中移除',
  skNoSongs: '還沒有歌曲,請在下方新增。', addSong: '＋ 新增歌曲…', delSk: '刪除選手', noMatchSk: '沒有符合的選手',
  emptySk: '請在曲庫右上角的「操作」→「登記選手」中登記姓名並分配歌曲。<br>設好 FP(需要的話再設 SP)後,播放清單會自動切換。',
  skDefault: '選手{n}', needSelSk: '請先選擇選手', delSkQ: '要刪除「{n}」嗎?(歌曲本身會保留)', skSongAdded: '已為{n}新增「{s}」',
  newPlQ: '新播放清單的名稱', renPlQ: '播放清單名稱', delPlQ: '要刪除「{n}」嗎?(歌曲和選手會保留在曲庫中)',
  progSet: '本輪為選手播放{p}', cycleSet: '迴圈第1〜{n}首', cycleAll: '迴圈全部', roundResetDone: '已回到第1輪(FP)',
  roundNext: '第{n}輪:選手播放{p}', deletedSk: '(已刪除的選手)', noSong: '無歌曲', noSongReg: '沒有登記歌曲', deletedSong: '(已刪除的歌曲)',
  noPl: '沒有播放清單', roundN: '第{n}輪', emptyPl: '請從曲庫的「歌曲」或「選手」中新增', noPlYet: '請用「新建」建立播放清單,或從曲庫中新增',
  allN: '全部{n}', cycleLine: '迴圈到這裡 ↑ ・ 下面不迴圈', dragTitle: '拖動以調整順序', numTitle: '顯示到這裡的總時長', origLen: '原長度',
  cumTitle: '從第1首到這首歌結束(含間隔)', cum: '共 {d}', moveUp: '上移', moveDown: '下移', removeFromPl: '從播放清單中移除',
  gapN: '間隔{g}', limitN: '切歌{l}', including: '含{x}', oneRound: '1輪:{n}項・{d}', ofAll: '(全部{n}項)',
  nowRest: '到第{n}首結束還剩 {r}・{w}約{e}結束', ifPlay: '若播放,', sumPlaying: '到第{n}首還剩 {r} → 約{e}結束',
  shuffleNoCalc: '隨機播放時不計算剩餘時間', shuffling: '隨機播放中', fromTop: '現在從頭播放,第{n}首約{e}結束',
  sumIdle: '到第{n}首 {d} ・ 現在播放約{e}結束', cycleShort: '(迴圈1〜{n})',
  dragSame: '第{n}首(原位置)', dragHere: '放在這裡 → 第{n}首', dragOrig: '原位置', dragTo: '→ 第{n}首', moved: '已從第{a}首移到第{b}首',
  dropHere: '加到這裡 → 第{n}首', dropHint: '拖到播放清單', andMore: '等{n}項', quote: '「{x}」', addedAtN: '已將{x}加到「{p}」的第{n}首',
  pressPlay: '請按播放按鈕', nothingPlayable: '沒有可以播放的歌曲', cantPlaySkip: '無法播放「{s}」,已跳過',
  noDataSkip: '找不到「{s}」的資料,已跳過', badFormat: '「{s}」的格式無法在此裝置上播放,已跳過', recovered: '播放中斷,已恢復',
  stuckRecovered: '播放卡住,已恢復', noTrack: '未選擇歌曲', npHint: '匯入檔案後按播放按鈕', nextIn: '{g}後下一首',
  skNoSongSkip: '{n} 沒有登記歌曲,已跳過', songMissingSkip: '找不到歌曲,已跳過',
  endReached: '已播放到最後。按播放按鈕開始下一輪', readyNext: '已準備好下一首。按播放按鈕開始',
  rep0: '不重複', rep1: '全部重複(繼續下一輪)', rep2: '單曲重複',
  nextLabel: '下一位', nextSoon: '馬上', manualStart: '按播放開始',
  sayFree: '{n},自由滑', sayShort: '{n},短節目',
  pressKey: '請按鍵…', unset: '未設定', change: '更改', resetDefault: '恢復預設',
  keysDesc: '點「更改」後按下要分配的鍵(也可與 Shift、Ctrl、Alt 組合)。按 Esc 取消。',
  version: '版本', tutorial: '使用說明(教程)', tutorialD: '用例子依次說明所有功能。', open: '開啟', storage: '儲存空間',
  scanNow: '重新檢查所有歌曲', speakNote: '未聯網時可能無法朗讀。', speakTest: '朗讀測試', presets: '推薦設定', beta: '測試版',
  storeUse: '已用 {u} / 剩餘 {f}', notPersist: '・儲存未固定', notPersistT: '儲存未固定。安裝為應用程式後,歌曲資料不易被清除。',
  updateReady: '有新版本。播放結束後請重新開啟應用程式', noStorage: '這個瀏覽器無法使用儲存功能', toc: '目錄', prev: '上一頁', next: '下一頁', finish: '完成',
  'ex.songA': '歌曲A', 'ex.songB': '歌曲B', 'ex.songC': '歌曲C', 'ex.songD': '歌曲D', 'ex.skA': '選手A', 'ex.skB': '選手B', 'ex.clubA': '俱樂部A', 'ex.clubB': '俱樂部B',
  'cat.play': '播放', 'cat.tracks': '歌曲調整', 'cat.sound': '音質', 'cat.skate': '滑冰', 'cat.display': '顯示', 'cat.keys': '鍵盤', 'cat.lang': '語言', 'cat.about': '資訊',
  "set.convQ": "轉成 MP3 的音質", "set.convQ.d": "把 WMA、AIFF 等無法直接播放的歌曲轉成 MP3。「高」為 256kbps(清晰),「低」為 128kbps(容量減半)。", "opt.convQ.hi": "高", "opt.convQ.lo": "低", "cv.row": "{k}→轉成MP3", "cv.rowT": "{k} 無法直接播放。按下即可轉成 MP3", "cv.ask": "有 {n} 首 {k} 歌曲,無法直接播放。\n\n要轉成 MP3 嗎?(音質:{q}。可在設定的「歌曲調整」中變更)", "cv.later": "之後要轉換時,請按歌曲列上的「→轉成MP3」。", "cv.noFF": "轉換功能尚未準備好。請在連上網路時再試一次。", "cv.fail": "無法轉換 {s}{e}", "cv.failN": "有 {n} 首無法轉換({s})。可能有防拷保護或檔案已損壞。", "cv.done": "已將 {n} 首轉成 MP3。", "cv.stop": "停止", "cv.prep": "正在準備轉換功能… {p}%", "cv.starting": "正在開始轉換…", "cv.now": "正在轉成 MP3 {n}/{m}", "cv.cantPlay": "「{s}」是 {k},無法播放。請用歌曲列上的「→轉成MP3」轉換。", "cv.st.ready": "轉換功能:已就緒(離線也能用)", "cv.st.loading": "轉換功能:下載中… {p}%", "cv.st.error": "轉換功能:下載失敗", "cv.st.none": "轉換功能:尚未準備(連上網路後會自動準備)", "cv.prepNow": "立即準備", "cv.need": "需要轉換的歌曲:{n} 首", "cv.needNone": "沒有需要轉換的歌曲", "cv.convAll": "全部轉換({n})", "sort.l": "排序", "sort.asc": "あ→ん", "sort.desc": "ん→あ", "sort.added": "加入順", "sort.asc.t": "依五十音順(あ→ん)排列", "sort.desc.t": "依五十音倒序(ん→あ)排列", "sort.added.t": "依匯入的順序排列", "yomi": "讀音(排序用,可不填)", "yomiEx": "例:たなか はなこ", "link.btn": "從附近的手機匯入", "link.btn.t": "用相機讀取手機畫面上的彩色方格來接收歌曲(不需 Wi-Fi 或網路)", "link.noMod": "無法載入接收功能。請在連上網路時重新開啟一次。", "link.done": "已從手機匯入 {n} 首。", "set.smartSort": "智慧排序", "set.smartSort.d": "關閉:只依第一個字排序(第一個字相同時依加入順序)。開啟:第一個字相同時,會比到出現差異的地方再排序。數字也會依 2→10 排列。",
  "cat.backup": "備份與還原", "bk.exp": "匯出(備份)", "bk.exp.d": "把歌曲(含音訊檔)、選手、播放清單和設定打包成一個檔案。在別的裝置上「還原」,就會變成和現在完全相同的狀態。", "bk.sum": "目前:歌曲 {a}・選手 {b}人・播放清單 {c}", "bk.save": "儲存為檔案", "bk.share": "傳送到其他裝置", "bk.shareNo": "這台裝置無法直接傳送,已改為儲存檔案。請用 Google 雲端硬碟或通訊軟體等傳送。", "bk.making": "正在建立檔案…", "bk.saved": "已將 {f}({d})儲存到下載資料夾。", "bk.sent": "已傳送 {f}。", "bk.imp": "還原", "bk.imp.d": "讀取匯出的檔案(.otobako),回到當時完全相同的狀態。這台裝置目前的歌曲、選手和播放清單將全部被取代。", "bk.pick": "選擇檔案", "bk.bad": "這不是 Otobako 的備份檔,或檔案已損壞。", "bk.confirm": "這是 {date} 建立的備份。\n歌曲 {a}・選手 {b}人・播放清單 {c}\n\n這台裝置的資料將全部被取代。要還原嗎?", "bk.restoring": "正在還原… {n}/{m} 首", "bk.done": "已還原,正在重新載入…", "bk.fail": "失敗了:{e}", "bk.space": "可用空間可能不足(約需 {d})。要繼續嗎?", "bk.empty": "目前沒有可匯出的資料。", "bk.tip": "例如:在 Chromebook 用「檔案」App 放到 Google 雲端硬碟,在手機上用「選擇檔案」從 Google 雲端硬碟選取。",
  'set.autoNext': '自動連續播放', 'set.autoNext.d': '關閉後,每首歌結束都會停下,準備好下一首等待。按播放按鈕開始。',
  'set.fadeIn': '淡入', 'set.fadeIn.d': '歌曲開始和恢復播放時,音量逐漸變大。', 'set.fadeInSec': '淡入時長',
  'set.fadeOut': '淡出', 'set.fadeOut.d': '在下一首、上一首、切換歌曲和「切歌」時(暫停會立即停止),先逐漸減小音量再切換。', 'set.fadeOutSec': '淡出時長',
  'set.seekSec': '方向鍵跳轉秒數', 'set.seekSec.d': '用 ← → 鍵後退/前進的秒數。',
  'set.trackVol': '單曲音量調整', 'set.trackVol.d': '開啟後,歌曲行會出現「…」按鈕,可按 ±12dB 調整每首歌的音量。',
  'set.silence': '靜音檢測與提示', 'set.silence.d': '找出歌曲開頭或結尾的長靜音,並在歌曲行上標記。點選標記可選擇是否跳過靜音。',
  'set.eqOn': '均衡器', 'set.eqOn.d': '統一調整所有歌曲的音質(低音〜高音)。',
  'set.nextBig': '放大顯示下一位', 'set.nextBig.d': '在播放欄上方以大字顯示下一位選手和歌曲。',
  'set.speak': '朗讀姓名', 'set.speak.d': '在選手的歌曲前朗讀「○○,自由滑」再播放。僅聯網時可用。',
  'set.skin': '設計', 'set.skin.d': '佈局和用法不變,只改變外觀。',
  'set.glass': '玻璃效果(B設計時)', 'set.glass.d': '「完整」會讓邊緣的背景產生折射。若感覺卡頓請選「輕量」。', 'opt.glass.full': '完整', 'opt.glass.lite': '輕量',
  'set.mode': '明暗', 'set.mode.d': '「自動」跟隨 Chromebook 的設定。',
  'set.accent': '強調色', 'set.accent.d': '在設計B中更改按鈕和選中項的顏色。',
  'set.fs': '文字大小', 'set.fs.d': '更改整個應用程式的文字大小。',
  'set.den': '列表密度', 'set.den.d': '更改歌曲和選手行的高度。',
  'set.btn': '按鈕大小', 'set.btn.d': '觸屏操作建議「大」,主要用滑鼠建議「小」。',
  'set.libShow': '曲庫顯示', 'set.libShow.d': '選「僅播放清單」時右側會佔滿螢幕,曲庫只在需要時用上方按鈕開啟。',
  'set.lang': '言語 / Language / 언어 / 語言', 'set.lang.d': '選擇應用程式的顯示語言。', 'set.marquee': '捲動顯示長文字', 'set.marquee.d': '將被截斷的歌名等橫向捲動,讓你看到完整內容。正在播放的歌曲和下一位會一直捲動,其他行在滑鼠移上去時捲動。', 'set.clock': '顯示時鐘', 'set.clock.d': '在播放清單上方顯示目前時間(精確到秒)。',
  'opt.seekSec.5': '5秒', 'opt.seekSec.10': '10秒', 'opt.seekSec.15': '15秒', 'opt.skin.win': 'A', 'opt.skin.ios': 'B',
  'opt.mode.auto': '自動', 'opt.mode.light': '淺色', 'opt.mode.dark': '深色',
  'opt.fs.s': '小', 'opt.fs.m': '標準', 'opt.fs.l': '大', 'opt.fs.xl': '特大',
  'opt.den.compact': '緊湊', 'opt.den.normal': '標準', 'opt.den.comfy': '寬鬆',
  'opt.btn.l': '大', 'opt.btn.s': '小', 'opt.libShow.both': '並排顯示', 'opt.libShow.pl': '僅播放清單',
  'opt.lang.ja': '日本語', 'opt.lang.en': 'English', 'opt.lang.ko': '한국어', 'opt.lang.zht': '繁體中文', 'opt.lang.zhs': '简体中文',
  'opt.accent.blue': '藍', 'opt.accent.indigo': '靛藍', 'opt.accent.purple': '紫', 'opt.accent.pink': '粉紅', 'opt.accent.red': '紅', 'opt.accent.orange': '橙', 'opt.accent.green': '綠', 'opt.accent.teal': '青',
  'eqp.flat': '平直', 'eqp.bass': '增強低音', 'eqp.vocal': '人聲・高音更清晰', 'eqp.rink': '減少回聲(冰場)', 'eqp.small': '小音箱',
  'act.play': '播放 / 暫停', 'act.next': '下一首', 'act.prev': '上一首', 'act.fwd': '快進', 'act.back': '快退', 'act.volUp': '音量加大', 'act.volDown': '音量減小', 'act.prog': '切換 FP / SP'
};
TUT_I18N.zht = [
  {t: '歡迎使用 Otobaco 音樂盒', b: x => `
    <p>Otobako 是花樣滑冰放音樂用的播放器,沒有網路也能使用。</p>
    <p>本說明以 <b>${x.n.sa}・${x.n.sb}・${x.n.sc}・${x.n.sd}</b> 和 <b>${x.n.ka}・${x.n.kb}</b> 為例。</p>
    <p>用「下一頁」依次檢視,或從下面的目錄選擇想看的專案。說明時,相關位置會<span class="hlx">閃藍光</span>。</p>
    <div class="toc"></div>`},
  {t: '1. 匯入歌曲', b: x => `
    <p>點選左側(曲庫)右上角的<b>「操作」</b>,會出現匯入按鈕。</p>
    <ul><li><b>匯入檔案</b>:選擇${x.n.sa}、${x.n.sb}…。在選擇介面的左側可以開啟 <b>Google 雲端硬碟、我的檔案和 USB 隨身碟</b>。</li>
    <li><b>匯入資料夾</b>:一次匯入資料夾中的所有歌曲。資料夾名稱直接成為<b>分類</b>。</li>
    <li>也可以把檔案拖到畫面上匯入。</li>
    <li><b>從附近的手機匯入</b>:按「操作」裡的按鈕並選擇存放的分類,再用手機相機掃描出現的 QR 碼。在開啟的頁面選歌並按「顯示代碼」,把手機立起來對準 Chromebook 的相機,歌曲就會透過畫面上的彩色方格傳過來。不需要 Wi-Fi 或網路。</li></ul>
    <p class="note">歌曲儲存在本裝置中,拔掉 USB 隨身碟也能播放。同一首歌不會重複匯入。</p>`},
  {t: '2. 整理歌曲', b: x => `
    ${x.song(x.n.sa, '0:30')}${x.song(x.n.sb, '2:50')}
    <ul><li>歌曲按<b>分類</b>歸在一起,點選標題可以摺疊/展開。用上方的<b>搜尋框</b>查詢歌名。</li>
    <li>用鉛筆按鈕可以<b>修改歌名</b>(例:「track01」→「${x.n.sa}」),原檔名不變。</li>
    <li>左側「操作」裡的<b>「排序」</b>可切換<b>あ→ん / ん→あ / 加入順</b>,分類、歌曲與選手都會重新排列。漢字名稱只要在選手的編輯欄填入<b>讀音</b>,就能依五十音排列。在設定開啟<b>「智慧排序」</b>後,第一個字相同的歌曲也會比到出現差異的地方再排序。</li>
    <li>勾選要改分類的歌曲,在「操作」的分類名稱欄輸入後點<b>「設為分類」</b>。用垃圾桶可從應用程式中刪除。</li>
    <li>如果歌曲開頭或結尾有較長靜音,會顯示<b>「靜音 ○秒」</b>標記。點選可選擇是否跳過靜音。</li>
    <li>在設定中開啟「單曲音量調整」後,可以用<b>「…」按鈕</b>調整每首歌的音量。</li></ul>`},
  {t: '3. 登記選手', b: x => `
    <p>把上方的切換設為<b>「選手」</b>,點選「操作」→<b>「登記選手」</b>。</p>
    <ol><li>姓名輸入「${x.n.ka}」,俱樂部輸入「${x.n.ca}」。</li>
    <li>從「＋ 新增歌曲…」新增 <b>${x.n.sa}</b> 和 <b>${x.n.sb}</b>(幾首都可以)。</li>
    <li>點${x.n.sa}的 <span class="pg FP">FP</span> 和${x.n.sb}的 <span class="pg SP">SP</span> 來設定。第一首新增的歌會自動成為 FP。</li></ol>
    ${x.sk(x.n.ka, x.n.ca, 'FP', x.n.sa)}${x.sk(x.n.kb, x.n.cb, 'FP', x.n.sc)}
    <p class="note">像${x.n.kb}那樣<b>只有 FP</b> 也沒問題。</p>`},
  {t: '4. 按俱樂部篩選', b: x => `
    <ul><li>在「操作」的俱樂部欄選擇<b>${x.n.ca}</b>,就只顯示${x.n.ca}的選手。</li>
    <li>接著勾選「全部」→ 點<b>「新增到列表」</b>,即可把${x.n.ca}全員一次加入播放清單。</li>
    <li>姓名旁邊總會顯示俱樂部名稱。</li></ul>`},
  {t: '5. 建立播放清單', b: x => `
    <p>勾選歌曲或選手後點<b>「新增到列表」</b>(或選手的「＋」),就會加入右側的播放清單。勾選後也可以用上方出現的提示欄新增。</p>
    <p>例:按 ${x.n.ka} → ${x.n.kb} → ${x.n.sd} 的順序排列</p>
    ${x.sk(x.n.ka, x.n.ca, 'FP', x.n.sa)}${x.sk(x.n.kb, x.n.cb, 'FP', x.n.sc)}${x.song(x.n.sd)}
    <ul><li>左側開著曲庫時,也可以把歌曲或選手的列<b>拖放</b>到右邊的播放清單,放在任意位置(觸控操作時先長按該列再移動)。勾選的多項可以一起拖。</li><li>上方可以<b>新建、重新命名、刪除</b>,播放清單數量不限。</li></ul>`},
  {t: '6. 調整順序・移除', b: x => `
    <ul><li>按住一行上下<b>拖動</b>(觸屏時按住左端的 ⠿)。要放入的位置會出現虛線框,並顯示「→ 第○首」。</li>
    <li>也可以用 <b>▲▼</b> 按鈕一格一格移動。用 <b>✕</b> 從播放清單中移除(歌曲本身不會刪除)。</li>
    <li>拖動時按 Esc 鍵會回到原位置。</li></ul>`},
  {t: '7. FP 與 SP 的輪換(輪)', b: x => `
    <p>播放清單播放到最後再回到開頭叫做<b>「一輪」</b>。每一輪 FP 和 SP 會自動互換。</p>
    <div class="ex-grid"><b>第1輪</b><span><span class="pg FP">FP</span> ${x.n.sa} → <span class="pg FP">FP</span> ${x.n.sc} → ${x.n.sd}</span>
    <b>第2輪</b><span><span class="pg SP">SP</span> ${x.n.sb} → <span class="pg FP">FP</span> ${x.n.sc} → ${x.n.sd}</span>
    <b>第3輪</b><span><span class="pg FP">FP</span> ${x.n.sa} → …(繼續交替)</span></div>
    <ul><li>${x.n.kb}沒有 SP,所以總是播放 FP。</li>
    <li>用上方的 <b>FP / SP</b> 按鈕可以手動更改本輪播放的曲目。</li>
    <li>要接著播放下一輪,請把重複設為「全部」。</li></ul>`},
  {t: '8. 檢視時間・迴圈範圍', b: x => `
    <ul><li>播放清單上方一行會一直顯示<b>總時長和預計結束時間</b>。</li>
    <li>點<b>「詳細」</b>會出現以下設定:
      <ul><li><b>回到第1輪</b>:從 FP 重新開始。</li>
      <li><b>迴圈 1〜○首</b>:例如設為「2」,就只重複 ${x.n.ka} → ${x.n.kb},不播放${x.n.sd}。</li>
      <li><b>從第1首到○首的總時長</b>:可以知道那首歌的結束時間(點歌曲編號也能指定)。</li></ul></li>
    <li>每行的「共」是從第1首到這首歌結束的時間。</li></ul>`},
  {t: '9. 播放操作', b: x => `
    <ul><li>大圓按鈕是<b>播放/暫停</b>,兩側按鈕是<b>上一首・下一首(跳過)</b>。</li>
    <li>可以切換隨機播放和重複(不重複 → 全部 → 單曲)。</li>
    <li>拖動上方的線條可以移動播放位置,右端可以調整音量。</li>
    <li>雙擊播放清單的一行,會從那首歌開始播放。</li>
    <li>鍵盤:Space 播放/暫停,← → 後退/前進,Shift+← → 上一首/下一首(可在設定中更改)。</li>
    <li>在設定中開啟「放大顯示下一位」後,播放欄上方會大字顯示下一位選手。</li></ul>`},
  {t: '10. 間隔與「切歌」', b: x => `
    <ul><li><b>間隔</b>:一首歌結束後到播放下一首之間的秒數(0〜30秒)。等待時按播放按鈕會立刻進入下一首。</li>
    <li><b>切歌</b>:例如設為「1:00」,每首歌播放1分鐘後就切到下一首。「關」則播放到最後。</li>
    <li>總時長和結束時間都會把這兩項計算在內。</li>
    <li>想每首歌都停下時,請在設定中關閉「自動連續播放」。</li></ul>`},
  {t: '11. 設定', b: x => `
    <p>用左下角的<b>齒輪按鈕</b>開啟設定,從左側列表選擇類別。</p>
    <ul><li><b>播放</b>:自動連續播放、淡入/淡出(秒數)、方向鍵跳轉秒數</li>
    <li><b>歌曲調整</b>:單曲音量調整、靜音檢測與提示</li>
    <li><b>音質</b>:均衡器(含推薦設定)</li>
    <li><b>滑冰</b>:放大顯示下一位、朗讀姓名(測試版)</li>
    <li><b>顯示</b>:設計A/B、淺色/深色、強調色、文字大小、列表密度、按鈕大小、曲庫顯示</li>
    <li><b>鍵盤</b>:快捷鍵分配</li>
    <li><b>語言</b>:日本語・English・한국어・繁體中文・简体中文</li></ul>`},
  {t: '13. 練習運營與安全', b: x => `
    <p>租場練習等多人觀看並操作時,可使用<b>練習運營模式</b>(從上方的人形圖示或設定的「練習運營」開啟)。</p>
    <ul><li>以大字顯示目前的選手與歌曲、<b>下一位</b>與歌曲,並顯示預計結束時間與剩餘時間。</li>
    <li>播放、暫停、下一首、上一首、<b>緊急停止</b>。下一首、上一首與 FP/SP 切換需<b>按兩次</b>才會執行,避免誤觸。</li>
    <li>模式中會鎖定編輯、刪除、匯入與還原。</li>
    <li>可復原上一步,並查看操作紀錄。</li></ul>
    <p><b>安全機制</b>:還原備份前會先檢查檔案,並自動儲存目前資料後再取代。會自動防止重複匯入同一首歌,設定中的<b>診斷</b>可檢查並修復資料。</p>
    <p><b>其他</b>:一首歌可屬於<b>多個分類</b>(都沒有則為未分類)。分類可用<b>清單</b>或<b>資料夾圖示</b>顯示,播放前的<b>倒數</b>與選手的<b>讀音欄</b>可在設定中開啟。</p>`},
  {t: '12. 遇到問題時', b: x => `
    <ul><li>如果播放中途停止,會自動從該位置重新播放。無法播放的檔案會被跳過。</li>
    <li>匯入的歌曲、選手和播放清單儲存在<b>本裝置中</b>。更新應用程式也不會消失。</li>
    <li>如果左下角顯示「儲存未固定」,安裝為應用程式後資料就不易被清除。</li>
    <li>隨時可以用左下角的 <b>?</b> 按鈕檢視本說明。</li></ul>`}
];

I18N.zhs = {
  'link.dest': '选择存放位置',
  'link.destD': '请选择收到的歌曲要放入的分类。',
  'link.destNew': '＋ 新建分类…',
  'link.destNewQ': '新分类的名称',
  'link.toDest': ' → 已放入"{c}"',
  'link.choose': '从手机接收',
  'link.wifi': '通过 Wi-Fi 接收',
  'link.wifiD': '速度快。手机与 Chromebook 需连到同一个 Wi-Fi(或热点)。',
  'link.opt': '开始接收',
  'link.optD': '显示二维码并启动摄像头。读取手机上的彩色方格,无需 Wi-Fi 或网络。',
  'err.generic': '发生未预期的错误。数据已保留。若持续发生,请查看设置中的"诊断"。',
  'db.blocked': '另一个标签页已打开 Otobaco,请关闭该标签页。',
  'imp.stop': '中止',
  'imp.now': '导入中 {n} / {m}',
  'imp.empty': '文件是空的',
  'imp.verify': '保存后验证失败',
  'imp.quota': '存储空间不足',
  'imp.sameName': '名称相同但内容不同(登记为另一首)',
  'imp.unreadable': '无法读取时长(文件可能已损坏)',
  'imp.cancelled': '已中止导入。',
  'imp.failedN': ' / 失败 {n} 个',
  'imp.report': '导入结果',
  'imp.summary': '新增 {a} 首 / 重复跳过 {b} 首 / 失败 {c} 首',
  'imp.failedH': '失败的文件',
  'imp.warnH': '需要确认的文件',
  'op.import': '导入歌曲({n} 首)',
  'store.low': '存储空间所剩不多。请整理不需要的歌曲或先备份。',
  'store.lowShort': '不足',
  'catBack': '返回分类列表',
  'catCleared': '已将 {n} 首移至未分类',
  'catRemoved': '已从 {n} 首移除分类"{c}"',
  'delPlaying': '包含正在播放的歌曲,删除后播放会停止。',
  'op.delSongs': '删除歌曲({n} 首)',
  'op.prog': '切换为 {p}',
  'op.round': '第 {n} 轮({p})',
  'op.next': '下一首',
  'op.prev': '上一首',
  'op.play': '播放',
  'op.pause': '暂停',
  'cd.msg': '{n}',
  'op.cd': '开始倒数({n} 秒)',
  'op.cdCancel': '取消倒数',
  'cd.cancelled': '已取消开始播放',
  'op.stop': '紧急停止',
  'prac.stopped': '已停止',
  'pw.paused': '播放意外停止。要继续播放吗?',
  'pw.dev': '音频输出设备已变更。',
  'pw.resume': '继续播放',
  'prac.locked': '练习运营模式中无法编辑(可在设置中解除锁定)',
  'prac.needPl': '请选择有歌曲的播放列表',
  'op.pracStart': '开始练习运营模式({p})',
  'op.pracEnd': '结束练习运营模式',
  'prac.title': '练习运营模式',
  'prac.btnT': '练习运营模式(大字显示)',
  'prac.chip': '练习中',
  'prac.endAt': '预计结束',
  'prac.elapsed': '已经过',
  'prac.min2': '缩小',
  'prac.exit': '结束',
  'prac.endQ': '要结束练习运营模式吗?(不会停止播放)',
  'prac.ended': '已结束练习运营模式({m} 分钟)',
  'prac.now': '当前',
  'prac.next': '下一位',
  'prac.prev': '上一首',
  'prac.nextB': '下一首',
  'prac.stop': '紧急停止',
  'prac.undo': '撤销上一步',
  'prac.undone': '已撤销',
  'prac.noUndo': '没有可撤销的操作',
  'prac.log': '操作记录',
  'op.undo': '撤销了上一步',
  'prac.again': '再按一次',
  'prac.rest': '剩余 {r}',
  'prac.total': '总长 {r}',
  'prac.cycle': '循环到第 {n} 个(共 {m})',
  'prac.gap': '曲间 {g}',
  'prac.autoOn': '自动连续播放 开',
  'prac.autoOff': '自动连续播放 关',
  'prac.shuffleOn': '随机播放中',
  'prac.notYet': '尚未播放',
  'prac.pressPlay': '按播放键开始',
  'prac.cancelCd': '取消',
  'prac.pause': '暂停',
  'prac.play': '播放',
  'prac.start': '练习运营模式',
  'prac.start.d': '以远处也看得清楚的大字显示来运营练习。为避免误操作,编辑会被锁定。',
  'prac.go': '开始',
  'prac.show': '回到画面',
  'prac.hist': '最近的练习',
  'prac.min': '{n} 分钟',
  'prac.ops': '操作 {n} 次',
  'diag.loading': '检查中…',
  'set.cdSec': '秒数',
  'diag.ver': '版本',
  'diag.schema': '数据格式',
  'diag.browser': '浏览器',
  'diag.storage': '存储空间',
  'diag.storageV': '已用 {u}MB / 上限 {q}MB / 剩余 {f}MB',
  'diag.persist': '数据保护',
  'diag.yes': '已固定',
  'diag.no': '未固定(浏览器可能清除)',
  'diag.db': '数据库',
  'diag.open': '已连接',
  'diag.closed': '未连接',
  'diag.counts': '数量',
  'diag.integ': '数据完整性',
  'diag.ok': '正常',
  'diag.integBad': '缺音频的歌曲 {a} / 孤立音频 {b} / 失效引用 {c}',
  'diag.sw': '离线支持',
  'diag.swOn': '已启用',
  'diag.swOff': '尚未应用(重新加载后启用)',
  'diag.swNo': '不支持',
  'diag.offline': '离线用文件',
  'diag.offlineBad': '缺少:{x}',
  'diag.audio': '音频输出',
  'diag.outputs': '输出设备 {n} 个',
  'diag.lastbk': '上次备份',
  'diag.conv': '转换功能',
  'diag.errors': '最近的错误',
  'diag.noErr': '没有错误记录。',
  'diag.rerun': '重新检查',
  'diag.repair': '修复数据',
  'diag.export': '导出诊断信息',
  'diag.clear': '清除错误记录',
  'diag.rebuild': '重新获取离线文件',
  'diag.privacy': '诊断信息不含曲名、文件名或音频。',
  'diag.exported': '已导出',
  'diag.repairQ': '将整理缺音频的歌曲、孤立音频与失效引用,可播放的歌曲不会被删除。要执行吗?',
  'diag.repaired': '已修复(孤立 {a} / 选手 {b} / 播放列表 {c})',
  'diag.needNet': '请先连上网络',
  'diag.rebuildQ': '将清除并重新下载离线文件,歌曲数据不受影响。',
  'bk.never': '尚未备份',
  'bk.last': '上次备份:{d}({n} 天前)',
  'bk.sum2': '歌曲 {a} / 选手 {b} / 播放列表 {c} / 约 {d}',
  'bk.check': '检查文件',
  'bk.cancel': '中止',
  'bk.v.layout': '文件结构不正确',
  'bk.v.dup': '音频重复',
  'bk.v.total': '文件大小不符(可能被截断)',
  'bk.v.noFile': '有 {n} 首歌曲缺少音频',
  'bk.v.hash': '有 {n} 个音频内容已损坏',
  'bk.verifying': '检查中 {n} / {m}',
  'bk.invalid': '此文件无法使用:{x}',
  'bk.valid': '没有问题(歌曲 {a} / 选手 {b} / 播放列表 {c})。当前数据未更改。',
  'bk.cancelled': '已中止,当前数据未更改。',
  'bk.newer': '此文件由较新版本创建,请先更新 App。',
  'bk.confirm2': '将以 {date} 的备份(歌曲 {a} / 选手 {b} / 播放列表 {c})替换。\n\n当前数据(歌曲 {A} / 选手 {B} / 播放列表 {C})将被替换。',
  'bk.autoNote': '还原前会自动备份当前数据(会下载文件)。',
  'bk.autoMaking': '正在创建还原前备份…',
  'bk.autoFail': '还原前备份失败,未进行还原。',
  'bk.writing': '写入中…',
  'bk.failSafe': '无法还原,原有数据未更改。({e})',
  'bk.done2': '已还原,数量一致(歌曲 {b} / 选手 {d} / 播放列表 {f})。',
  'bk.doneDiff': '已还原,但数量与文件不同(歌曲 {a}→{b} / 选手 {c}→{d} / 播放列表 {e}→{f})。',
  'bk.remind': '已 {n} 天未备份,可在设置中备份。',
  'cv.tooBig': '文件太大无法转换(上限 400MB)',
  'cv.sizes': '({a} → {b})',
  'cv.cancelled': '中止 {n} 个(保留原文件)',
  'net.off': '离线',
  'net.offT': '未联网。播放与编辑仍可使用。',
  'ver.mixed': '检测到文件版本混杂。若重新加载无效,请在诊断中执行"重新获取离线文件"。',
  'integ.warn': '发现 {n} 处数据不一致,可在设置的"诊断"中修复。',
  'upd.msg': '有新版本。',
  'upd.now': '立即更新',
  'upd.later': '稍后',
  'upd.confirmPlaying': '正在播放或练习中,更新会停止播放。要更新吗?',
  'sw.prepFail': '离线准备尚未完成,请在联网状态下重新加载。',
  'setCatT': '为选中的歌曲添加分类(可属于多个分类)',
  'unsetCat': '移除分类',
  'unsetCatT': '将输入的分类从选中的歌曲移除(都没有则为未分类)',
  'act.stop': '紧急停止',
  'cat.prac': '练习运营',
  'cat.diag': '诊断',
  'set.yomiOn': '选手读音栏',
  'set.yomiOn.d': '关闭后,已输入的读音仍会用于排序。',
  'set.cdOn': '播放前倒数',
  'set.cdOn.d': '仅在由停止状态按播放键时有效,自动换曲与曲切不会倒数。',
  'set.cdSec.d': '',
  'set.catView': '分类显示方式',
  'set.catView.d': '以列表或文件夹图标并排显示。',
  'set.catIcon': '文件夹图标大小',
  'set.catIcon.d': '',
  'set.pracLock': '练习运营模式中锁定编辑',
  'set.pracLock.d': '防止修改、删除、导入与还原。',
  'set.pracConfirm': '练习运营模式中按两次确认',
  'set.pracConfirm.d': '误按下一首、上一首与 FP/SP 切换时不会立即执行。',
  'set.bkAuto': '还原前自动备份',
  'set.bkAuto.d': '即使还原出错,也能回到原本的数据。',
  'set.bkRemind': '备份提醒',
  'set.bkRemind.d': '距上次备份超过指定天数时,启动时提醒。',
  'set.updMode': 'App 更新',
  'set.updMode.d': '"询问"会通知新版本;"自动"仅在未播放或练习时切换。',
  'opt.cdSec.3': '3 秒',
  'opt.cdSec.5': '5 秒',
  'opt.cdSec.10': '10 秒',
  'opt.catView.list': '列表',
  'opt.catView.icon': '图标',
  'opt.catIcon.s': '小',
  'opt.catIcon.m': '中',
  'opt.catIcon.l': '大',
  'opt.bkRemind.0': '不提醒',
  'opt.bkRemind.7': '7 天',
  'opt.bkRemind.14': '14 天',
  'opt.bkRemind.30': '30 天',
  'opt.updMode.ask': '询问',
  'opt.updMode.auto': '自动',
  appName: 'Otobaco 音乐盒', songs: '歌曲', skaters: '选手', library: '曲库', playlist: '播放列表',
  searchSong: '搜索歌曲', searchName: '搜索姓名', ops: '操作', opsTitle: '打开导入、分类、添加等操作',
  addToList: '添加到列表', add: '添加', clearSel: '取消选择', importFiles: '导入文件', importFilesT: '选择音频文件导入(也可从 Google 云端硬盘和 U 盘导入)',
  importDir: '导入文件夹', importDirT: '导入整个文件夹(文件夹名称将成为分类)', foldAll: '折叠/展开分类', foldT: '折叠或展开所有分类',
  selectAll: '全选', selectAllShown: '选择所有显示项', all: '全部', allBtn: '全部', catName: '分类名称', setCat: '设为分类', addToPlTitle: '添加到播放列表',
  delSelT: '删除所选歌曲', skNew: '登记选手', addSkToPlT: '将所选选手添加到播放列表', helpT: '使用说明(教程)', settings: '设置',
  libOpenT: '打开/关闭曲库', choosePl: '选择播放列表', new: '新建', newPlT: '新建播放列表', rename: '重命名', delPlT: '删除播放列表',
  playFromTop: '从头播放', progT: '本轮为选手播放的曲目', roundT: '每次播放到最后回到开头时,FP 和 SP 会互换。没有 SP 的选手播放 FP。',
  details: '详细', detT: '打开循环范围和总时长设置', roundReset: '回到第1轮', cycleFrom: '循环 1〜', cycleTo: '首', uptoFrom: '从第1首到', uptoTo: '首的总时长',
  editTitle: '编辑歌名', shuffle: '随机播放', prevT: '上一首', playPause: '播放/暂停', nextT: '下一首(跳过)', gap: '间隔', gapT: '一首歌结束后等待多少秒再播放下一首',
  limit: '切歌', limitT: '超过这个时间就切到下一首(关闭则播放到最后)', volume: '音量', position: '播放位置', dropHere: '把音频文件拖放到这里',
  secN: '{n}秒', off: '关', uncat: '未分类', noAudio: '没有找到音频文件', saveFail: '无法保存(请检查剩余空间)',
  imported: '已导入{n}首', importedSkip: '(其中{n}首已导入过)', renamed: '歌名已改为「{v}」',
  scanRunning: '正在检查静音…(剩余{n}首)', scanFound: '有静音的歌曲:{n}首',
  silMsg: '歌曲开头有 {h}秒、结尾有 {e}秒 的静音。', silAsk: '播放时跳过静音吗?(原文件不会改变)', silNowCut: '目前会跳过静音播放。',
  silCut: '跳过静音', silKeep: '照常播放', silCutDone: '将跳过静音播放', silKeepDone: '静音也照常播放',
  silCutting: '正在跳过静音(点击更改)', silCutShort: '已剪静音', silKept: '保留静音(点击更改)', silFoundT: '有静音(点击选择)', silShort: '静音 {s}秒',
  trackVolT: '这首歌的音量', reset: '重置', allCats: '所有分类({n})', countSongs: '{n}首・{d}', noMatchSong: '没有符合的歌曲',
  emptyLib: '请点击曲库右上角的「操作」→「导入文件」选择音频文件。<br>在选择界面的左侧可以打开 Google 云端硬盘、我的文件和 U 盘。<br>使用说明请点左下角的 ? 按钮。',
  selCat: '选择这个分类的全部歌曲', select: '选择', unplayable: '无法播放?', playThis: '播放这首歌', selSongs: '已选择{n}首', selSk: '已选择{n}人',
  needSelSong: '请先选择歌曲', needCat: '请输入分类名称', catSet: '已将{n}首歌归入「{c}」', plDefault: '播放列表{n}',
  addedTo: '已将{x}添加到「{p}」', nSongs: '{n}首', delSongsQ: '要从应用中删除所选的{n}首歌吗?原文件不会被删除。',
  allClubs: '所有俱乐部({n}人)', nPeople: '{n}人', noClub: '未登记俱乐部', notSet: '未设置', none: '无', close: '关闭', skEdit: '登记/编辑歌曲',
  name: '姓名', club: '俱乐部', clubEx: '例:○○花滑俱乐部', setFP: '设为 FP', setSP: '设为 SP', removeFromSk: '从这位选手中移除',
  skNoSongs: '还没有歌曲,请在下方添加。', addSong: '＋ 添加歌曲…', delSk: '删除选手', noMatchSk: '没有符合的选手',
  emptySk: '请在曲库右上角的「操作」→「登记选手」中登记姓名并分配歌曲。<br>设好 FP(需要的话再设 SP)后,播放列表会自动切换。',
  skDefault: '选手{n}', needSelSk: '请先选择选手', delSkQ: '要删除「{n}」吗?(歌曲本身会保留)', skSongAdded: '已为{n}添加「{s}」',
  newPlQ: '新播放列表的名称', renPlQ: '播放列表名称', delPlQ: '要删除「{n}」吗?(歌曲和选手会保留在曲库中)',
  progSet: '本轮为选手播放{p}', cycleSet: '循环第1〜{n}首', cycleAll: '循环全部', roundResetDone: '已回到第1轮(FP)',
  roundNext: '第{n}轮:选手播放{p}', deletedSk: '(已删除的选手)', noSong: '无歌曲', noSongReg: '没有登记歌曲', deletedSong: '(已删除的歌曲)',
  noPl: '没有播放列表', roundN: '第{n}轮', emptyPl: '请从曲库的「歌曲」或「选手」中添加', noPlYet: '请用「新建」创建播放列表,或从曲库中添加',
  allN: '全部{n}', cycleLine: '循环到这里 ↑ ・ 下面不循环', dragTitle: '拖动以调整顺序', numTitle: '显示到这里的总时长', origLen: '原长度',
  cumTitle: '从第1首到这首歌结束(含间隔)', cum: '共 {d}', moveUp: '上移', moveDown: '下移', removeFromPl: '从播放列表中移除',
  gapN: '间隔{g}', limitN: '切歌{l}', including: '含{x}', oneRound: '1轮:{n}项・{d}', ofAll: '(全部{n}项)',
  nowRest: '到第{n}首结束还剩 {r}・{w}约{e}结束', ifPlay: '若播放,', sumPlaying: '到第{n}首还剩 {r} → 约{e}结束',
  shuffleNoCalc: '随机播放时不计算剩余时间', shuffling: '随机播放中', fromTop: '现在从头播放,第{n}首约{e}结束',
  sumIdle: '到第{n}首 {d} ・ 现在播放约{e}结束', cycleShort: '(循环1〜{n})',
  dragSame: '第{n}首(原位置)', dragHere: '放在这里 → 第{n}首', dragOrig: '原位置', dragTo: '→ 第{n}首', moved: '已从第{a}首移到第{b}首',
  dropHere: '加到这里 → 第{n}首', dropHint: '拖到播放列表', andMore: '等{n}项', quote: '“{x}”', addedAtN: '已将{x}添加到“{p}”的第{n}首',
  pressPlay: '请按播放按钮', nothingPlayable: '没有可以播放的歌曲', cantPlaySkip: '无法播放「{s}」,已跳过',
  noDataSkip: '找不到「{s}」的数据,已跳过', badFormat: '「{s}」的格式无法在此设备上播放,已跳过', recovered: '播放中断,已恢复',
  stuckRecovered: '播放卡住,已恢复', noTrack: '未选择歌曲', npHint: '导入文件后按播放按钮', nextIn: '{g}后下一首',
  skNoSongSkip: '{n} 没有登记歌曲,已跳过', songMissingSkip: '找不到歌曲,已跳过',
  endReached: '已播放到最后。按播放按钮开始下一轮', readyNext: '已准备好下一首。按播放按钮开始',
  rep0: '不重复', rep1: '全部重复(继续下一轮)', rep2: '单曲重复',
  nextLabel: '下一位', nextSoon: '马上', manualStart: '按播放开始',
  sayFree: '{n},自由滑', sayShort: '{n},短节目',
  pressKey: '请按键…', unset: '未设置', change: '更改', resetDefault: '恢复默认',
  keysDesc: '点「更改」后按下要分配的键(也可与 Shift、Ctrl、Alt 组合)。按 Esc 取消。',
  version: '版本', tutorial: '使用说明(教程)', tutorialD: '用例子依次说明所有功能。', open: '打开', storage: '存储空间',
  scanNow: '重新检查所有歌曲', speakNote: '未联网时可能无法朗读。', speakTest: '朗读测试', presets: '推荐设置', beta: '测试版',
  storeUse: '已用 {u} / 剩余 {f}', notPersist: '・存储未固定', notPersistT: '存储未固定。安装为应用后,歌曲数据不易被清除。',
  updateReady: '有新版本。播放结束后请重新打开应用', noStorage: '此浏览器无法使用保存功能', toc: '目录', prev: '上一页', next: '下一页', finish: '完成',
  'ex.songA': '歌曲A', 'ex.songB': '歌曲B', 'ex.songC': '歌曲C', 'ex.songD': '歌曲D', 'ex.skA': '选手A', 'ex.skB': '选手B', 'ex.clubA': '俱乐部A', 'ex.clubB': '俱乐部B',
  'cat.play': '播放', 'cat.tracks': '歌曲调整', 'cat.sound': '音质', 'cat.skate': '滑冰', 'cat.display': '显示', 'cat.keys': '键盘', 'cat.lang': '语言', 'cat.about': '信息',
  "set.convQ": "转成 MP3 的音质", "set.convQ.d": "把 WMA、AIFF 等无法直接播放的歌曲转成 MP3。“高”为 256kbps(清晰),“低”为 128kbps(容量减半)。", "opt.convQ.hi": "高", "opt.convQ.lo": "低", "cv.row": "{k}→转成MP3", "cv.rowT": "{k} 无法直接播放。点一下即可转成 MP3", "cv.ask": "有 {n} 首 {k} 歌曲,无法直接播放。\n\n要转成 MP3 吗?(音质:{q}。可在设置的“歌曲调整”中更改)", "cv.later": "之后要转换时,请点歌曲行上的“→转成MP3”。", "cv.noFF": "转换功能尚未准备好。请在联网时再试一次。", "cv.fail": "无法转换 {s}{e}", "cv.failN": "有 {n} 首无法转换({s})。可能有防复制保护或文件已损坏。", "cv.done": "已将 {n} 首转成 MP3。", "cv.stop": "停止", "cv.prep": "正在准备转换功能… {p}%", "cv.starting": "正在开始转换…", "cv.now": "正在转成 MP3 {n}/{m}", "cv.cantPlay": "“{s}”是 {k},无法播放。请用歌曲行上的“→转成MP3”转换。", "cv.st.ready": "转换功能:已就绪(离线也能用)", "cv.st.loading": "转换功能:下载中… {p}%", "cv.st.error": "转换功能:下载失败", "cv.st.none": "转换功能:尚未准备(联网后会自动准备)", "cv.prepNow": "立即准备", "cv.need": "需要转换的歌曲:{n} 首", "cv.needNone": "没有需要转换的歌曲", "cv.convAll": "全部转换({n})", "sort.l": "排序", "sort.asc": "あ→ん", "sort.desc": "ん→あ", "sort.added": "添加顺", "sort.asc.t": "按五十音顺序(あ→ん)排列", "sort.desc.t": "按五十音倒序(ん→あ)排列", "sort.added.t": "按导入的顺序排列", "yomi": "读音(排序用,可不填)", "yomiEx": "例:たなか はなこ", "link.btn": "从附近的手机导入", "link.btn.t": "用摄像头读取手机屏幕上的彩色方格来接收歌曲(无需 Wi-Fi 或网络)", "link.noMod": "无法加载接收功能。请在联网时重新打开一次。", "link.done": "已从手机导入 {n} 首。", "set.smartSort": "智能排序", "set.smartSort.d": "关闭:只按第一个字排序(第一个字相同时按添加顺序)。开启:第一个字相同时,会比到出现差异的地方再排序。数字也会按 2→10 排列。",
  "cat.backup": "备份与恢复", "bk.exp": "导出(备份)", "bk.exp.d": "把歌曲(含音频文件)、选手、播放列表和设置打包成一个文件。在别的设备上“恢复”,就会变成和现在完全相同的状态。", "bk.sum": "当前:歌曲 {a}・选手 {b}人・播放列表 {c}", "bk.save": "保存为文件", "bk.share": "发送到其他设备", "bk.shareNo": "这台设备无法直接发送,已改为保存文件。请用 Google 云端硬盘或聊天软件等发送。", "bk.making": "正在创建文件…", "bk.saved": "已将 {f}({d})保存到下载文件夹。", "bk.sent": "已发送 {f}。", "bk.imp": "恢复", "bk.imp.d": "读取导出的文件(.otobako),回到当时完全相同的状态。这台设备当前的歌曲、选手和播放列表将全部被替换。", "bk.pick": "选择文件", "bk.bad": "这不是 Otobako 的备份文件,或文件已损坏。", "bk.confirm": "这是 {date} 创建的备份。\n歌曲 {a}・选手 {b}人・播放列表 {c}\n\n这台设备的数据将全部被替换。要恢复吗?", "bk.restoring": "正在恢复… {n}/{m} 首", "bk.done": "已恢复,正在重新加载…", "bk.fail": "失败了:{e}", "bk.space": "可用空间可能不足(约需 {d})。要继续吗?", "bk.empty": "目前没有可导出的数据。", "bk.tip": "例如:在 Chromebook 用“文件”应用放到 Google 云端硬盘,在手机上用“选择文件”从 Google 云端硬盘选取。",
  'set.autoNext': '自动连续播放', 'set.autoNext.d': '关闭后,每首歌结束都会停下,准备好下一首等待。按播放按钮开始。',
  'set.fadeIn': '淡入', 'set.fadeIn.d': '歌曲开始和恢复播放时,音量逐渐变大。', 'set.fadeInSec': '淡入时长',
  'set.fadeOut': '淡出', 'set.fadeOut.d': '在下一首、上一首、切换歌曲和「切歌」时(暂停会立即停止),先逐渐减小音量再切换。', 'set.fadeOutSec': '淡出时长',
  'set.seekSec': '方向键跳转秒数', 'set.seekSec.d': '用 ← → 键后退/前进的秒数。',
  'set.trackVol': '单曲音量调整', 'set.trackVol.d': '开启后,歌曲行会出现「…」按钮,可按 ±12dB 调整每首歌的音量。',
  'set.silence': '静音检测与提示', 'set.silence.d': '找出歌曲开头或结尾的长静音,并在歌曲行上标记。点击标记可选择是否跳过静音。',
  'set.eqOn': '均衡器', 'set.eqOn.d': '统一调整所有歌曲的音质(低音〜高音)。',
  'set.nextBig': '放大显示下一位', 'set.nextBig.d': '在播放栏上方以大字显示下一位选手和歌曲。',
  'set.speak': '朗读姓名', 'set.speak.d': '在选手的歌曲前朗读「○○,自由滑」再播放。仅联网时可用。',
  'set.skin': '设计', 'set.skin.d': '布局和用法不变,只改变外观。',
  'set.glass': '玻璃效果(B设计时)', 'set.glass.d': '“完整”会让边缘的背景产生折射。若感觉卡顿请选“轻量”。', 'opt.glass.full': '完整', 'opt.glass.lite': '轻量',
  'set.mode': '明暗', 'set.mode.d': '「自动」跟随 Chromebook 的设置。',
  'set.accent': '强调色', 'set.accent.d': '在设计B中更改按钮和选中项的颜色。',
  'set.fs': '文字大小', 'set.fs.d': '更改整个应用的文字大小。',
  'set.den': '列表密度', 'set.den.d': '更改歌曲和选手行的高度。',
  'set.btn': '按钮大小', 'set.btn.d': '触屏操作建议「大」,主要用鼠标建议「小」。',
  'set.libShow': '曲库显示', 'set.libShow.d': '选「仅播放列表」时右侧会占满屏幕,曲库只在需要时用上方按钮打开。',
  'set.lang': '言語 / Language / 언어 / 语言', 'set.lang.d': '选择应用的显示语言。', 'set.marquee': '滚动显示长文字', 'set.marquee.d': '将被截断的歌名等横向滚动,让你看到完整内容。正在播放的歌曲和下一位会一直滚动,其他行在鼠标移上去时滚动。', 'set.clock': '显示时钟', 'set.clock.d': '在播放列表上方显示当前时间(精确到秒)。',
  'opt.seekSec.5': '5秒', 'opt.seekSec.10': '10秒', 'opt.seekSec.15': '15秒', 'opt.skin.win': 'A', 'opt.skin.ios': 'B',
  'opt.mode.auto': '自动', 'opt.mode.light': '浅色', 'opt.mode.dark': '深色',
  'opt.fs.s': '小', 'opt.fs.m': '标准', 'opt.fs.l': '大', 'opt.fs.xl': '特大',
  'opt.den.compact': '紧凑', 'opt.den.normal': '标准', 'opt.den.comfy': '宽松',
  'opt.btn.l': '大', 'opt.btn.s': '小', 'opt.libShow.both': '并排显示', 'opt.libShow.pl': '仅播放列表',
  'opt.lang.ja': '日本語', 'opt.lang.en': 'English', 'opt.lang.ko': '한국어', 'opt.lang.zht': '繁體中文', 'opt.lang.zhs': '简体中文',
  'opt.accent.blue': '蓝', 'opt.accent.indigo': '靛蓝', 'opt.accent.purple': '紫', 'opt.accent.pink': '粉红', 'opt.accent.red': '红', 'opt.accent.orange': '橙', 'opt.accent.green': '绿', 'opt.accent.teal': '青',
  'eqp.flat': '平直', 'eqp.bass': '增强低音', 'eqp.vocal': '人声・高音更清晰', 'eqp.rink': '减少回声(冰场)', 'eqp.small': '小音箱',
  'act.play': '播放 / 暂停', 'act.next': '下一首', 'act.prev': '上一首', 'act.fwd': '快进', 'act.back': '快退', 'act.volUp': '音量加大', 'act.volDown': '音量减小', 'act.prog': '切换 FP / SP'
};
TUT_I18N.zhs = [
  {t: '欢迎使用 Otobaco 音乐盒', b: x => `
    <p>Otobako 是花样滑冰放音乐用的播放器,没有网络也能使用。</p>
    <p>本说明以 <b>${x.n.sa}・${x.n.sb}・${x.n.sc}・${x.n.sd}</b> 和 <b>${x.n.ka}・${x.n.kb}</b> 为例。</p>
    <p>用「下一页」依次查看,或从下面的目录选择想看的项目。说明时,相关位置会<span class="hlx">闪蓝光</span>。</p>
    <div class="toc"></div>`},
  {t: '1. 导入歌曲', b: x => `
    <p>点击左侧(曲库)右上角的<b>「操作」</b>,会出现导入按钮。</p>
    <ul><li><b>导入文件</b>:选择${x.n.sa}、${x.n.sb}…。在选择界面的左侧可以打开 <b>Google 云端硬盘、我的文件和 U 盘</b>。</li>
    <li><b>导入文件夹</b>:一次导入文件夹中的所有歌曲。文件夹名称直接成为<b>分类</b>。</li>
    <li>也可以把文件拖到画面上导入。</li>
    <li><b>从附近的手机导入</b>:按“操作”里的按钮并选择存放的分类,再用手机相机扫描出现的二维码。在打开的页面选歌并按“显示代码”,把手机立起来对准 Chromebook 的摄像头,歌曲就会通过屏幕上的彩色方格传过来。不需要 Wi-Fi 或网络。</li></ul>
    <p class="note">歌曲保存在本设备中,拔掉 U 盘也能播放。同一首歌不会重复导入。</p>`},
  {t: '2. 整理歌曲', b: x => `
    ${x.song(x.n.sa, '0:30')}${x.song(x.n.sb, '2:50')}
    <ul><li>歌曲按<b>分类</b>归在一起,点击标题可以折叠/展开。用上方的<b>搜索框</b>查找歌名。</li>
    <li>用铅笔按钮可以<b>修改歌名</b>(例:「track01」→「${x.n.sa}」),原文件名不变。</li>
    <li>左侧“操作”里的<b>“排序”</b>可切换<b>あ→ん / ん→あ / 添加顺</b>,分类、歌曲和选手都会重新排列。汉字名称只要在选手的编辑栏填入<b>读音</b>,就能按五十音排列。在设置打开<b>“智能排序”</b>后,第一个字相同的歌曲也会比到出现差异的地方再排序。</li>
    <li>勾选要改分类的歌曲,在「操作」的分类名称栏输入后点<b>「设为分类」</b>。用垃圾桶可从应用中删除。</li>
    <li>如果歌曲开头或结尾有较长静音,会显示<b>「静音 ○秒」</b>标记。点击可选择是否跳过静音。</li>
    <li>在设置中开启「单曲音量调整」后,可以用<b>「…」按钮</b>调整每首歌的音量。</li></ul>`},
  {t: '3. 登记选手', b: x => `
    <p>把上方的切换设为<b>「选手」</b>,点击「操作」→<b>「登记选手」</b>。</p>
    <ol><li>姓名输入「${x.n.ka}」,俱乐部输入「${x.n.ca}」。</li>
    <li>从「＋ 添加歌曲…」添加 <b>${x.n.sa}</b> 和 <b>${x.n.sb}</b>(几首都可以)。</li>
    <li>点${x.n.sa}的 <span class="pg FP">FP</span> 和${x.n.sb}的 <span class="pg SP">SP</span> 来设定。第一首添加的歌会自动成为 FP。</li></ol>
    ${x.sk(x.n.ka, x.n.ca, 'FP', x.n.sa)}${x.sk(x.n.kb, x.n.cb, 'FP', x.n.sc)}
    <p class="note">像${x.n.kb}那样<b>只有 FP</b> 也没问题。</p>`},
  {t: '4. 按俱乐部筛选', b: x => `
    <ul><li>在「操作」的俱乐部栏选择<b>${x.n.ca}</b>,就只显示${x.n.ca}的选手。</li>
    <li>接着勾选「全部」→ 点<b>「添加到列表」</b>,即可把${x.n.ca}全员一次加入播放列表。</li>
    <li>姓名旁边总会显示俱乐部名称。</li></ul>`},
  {t: '5. 创建播放列表', b: x => `
    <p>勾选歌曲或选手后点<b>「添加到列表」</b>(或选手的「＋」),就会加入右侧的播放列表。勾选后也可以用上方出现的提示栏添加。</p>
    <p>例:按 ${x.n.ka} → ${x.n.kb} → ${x.n.sd} 的顺序排列</p>
    ${x.sk(x.n.ka, x.n.ca, 'FP', x.n.sa)}${x.sk(x.n.kb, x.n.cb, 'FP', x.n.sc)}${x.song(x.n.sd)}
    <ul><li>左侧打开曲库时,也可以把歌曲或选手的行<b>拖放</b>到右边的播放列表,放在任意位置(触控操作时先长按该行再移动)。勾选的多项可以一起拖。</li><li>上方可以<b>新建、重命名、删除</b>,播放列表数量不限。</li></ul>`},
  {t: '6. 调整顺序・移除', b: x => `
    <ul><li>按住一行上下<b>拖动</b>(触屏时按住左端的 ⠿)。要放入的位置会出现虚线框,并显示「→ 第○首」。</li>
    <li>也可以用 <b>▲▼</b> 按钮一格一格移动。用 <b>✕</b> 从播放列表中移除(歌曲本身不会删除)。</li>
    <li>拖动时按 Esc 键会回到原位置。</li></ul>`},
  {t: '7. FP 与 SP 的轮换(轮)', b: x => `
    <p>播放列表播放到最后再回到开头叫做<b>「一轮」</b>。每一轮 FP 和 SP 会自动互换。</p>
    <div class="ex-grid"><b>第1轮</b><span><span class="pg FP">FP</span> ${x.n.sa} → <span class="pg FP">FP</span> ${x.n.sc} → ${x.n.sd}</span>
    <b>第2轮</b><span><span class="pg SP">SP</span> ${x.n.sb} → <span class="pg FP">FP</span> ${x.n.sc} → ${x.n.sd}</span>
    <b>第3轮</b><span><span class="pg FP">FP</span> ${x.n.sa} → …(继续交替)</span></div>
    <ul><li>${x.n.kb}没有 SP,所以总是播放 FP。</li>
    <li>用上方的 <b>FP / SP</b> 按钮可以手动更改本轮播放的曲目。</li>
    <li>要接着播放下一轮,请把重复设为「全部」。</li></ul>`},
  {t: '8. 查看时间・循环范围', b: x => `
    <ul><li>播放列表上方一行会一直显示<b>总时长和预计结束时间</b>。</li>
    <li>点<b>「详细」</b>会出现以下设置:
      <ul><li><b>回到第1轮</b>:从 FP 重新开始。</li>
      <li><b>循环 1〜○首</b>:例如设为「2」,就只重复 ${x.n.ka} → ${x.n.kb},不播放${x.n.sd}。</li>
      <li><b>从第1首到○首的总时长</b>:可以知道那首歌的结束时间(点歌曲编号也能指定)。</li></ul></li>
    <li>每行的「共」是从第1首到这首歌结束的时间。</li></ul>`},
  {t: '9. 播放操作', b: x => `
    <ul><li>大圆按钮是<b>播放/暂停</b>,两侧按钮是<b>上一首・下一首(跳过)</b>。</li>
    <li>可以切换随机播放和重复(不重复 → 全部 → 单曲)。</li>
    <li>拖动上方的线条可以移动播放位置,右端可以调整音量。</li>
    <li>双击播放列表的一行,会从那首歌开始播放。</li>
    <li>键盘:Space 播放/暂停,← → 后退/前进,Shift+← → 上一首/下一首(可在设置中更改)。</li>
    <li>在设置中开启「放大显示下一位」后,播放栏上方会大字显示下一位选手。</li></ul>`},
  {t: '10. 间隔与「切歌」', b: x => `
    <ul><li><b>间隔</b>:一首歌结束后到播放下一首之间的秒数(0〜30秒)。等待时按播放按钮会立刻进入下一首。</li>
    <li><b>切歌</b>:例如设为「1:00」,每首歌播放1分钟后就切到下一首。「关」则播放到最后。</li>
    <li>总时长和结束时间都会把这两项计算在内。</li>
    <li>想每首歌都停下时,请在设置中关闭「自动连续播放」。</li></ul>`},
  {t: '11. 设置', b: x => `
    <p>用左下角的<b>齿轮按钮</b>打开设置,从左侧列表选择类别。</p>
    <ul><li><b>播放</b>:自动连续播放、淡入/淡出(秒数)、方向键跳转秒数</li>
    <li><b>歌曲调整</b>:单曲音量调整、静音检测与提示</li>
    <li><b>音质</b>:均衡器(含推荐设置)</li>
    <li><b>滑冰</b>:放大显示下一位、朗读姓名(测试版)</li>
    <li><b>显示</b>:设计A/B、浅色/深色、强调色、文字大小、列表密度、按钮大小、曲库显示</li>
    <li><b>键盘</b>:快捷键分配</li>
    <li><b>语言</b>:日本語・English・한국어・繁體中文・简体中文</li></ul>`},
  {t: '13. 练习运营与安全', b: x => `
    <p>租场练习等多人观看并操作时,可使用<b>练习运营模式</b>(从上方的人形图标或设置的"练习运营"打开)。</p>
    <ul><li>以大字显示当前的选手与歌曲、<b>下一位</b>与歌曲,并显示预计结束时间与剩余时间。</li>
    <li>播放、暂停、下一首、上一首、<b>紧急停止</b>。下一首、上一首与 FP/SP 切换需<b>按两次</b>才会执行,避免误触。</li>
    <li>模式中会锁定编辑、删除、导入与还原。</li>
    <li>可撤销上一步,并查看操作记录。</li></ul>
    <p><b>安全机制</b>:还原备份前会先检查文件,并自动保存当前数据后再替换。会自动防止重复导入同一首歌,设置中的<b>诊断</b>可检查并修复数据。</p>
    <p><b>其他</b>:一首歌可属于<b>多个分类</b>(都没有则为未分类)。分类可用<b>列表</b>或<b>文件夹图标</b>显示,播放前的<b>倒数</b>与选手的<b>读音栏</b>可在设置中开启。</p>`},
  {t: '12. 遇到问题时', b: x => `
    <ul><li>如果播放中途停止,会自动从该位置重新播放。无法播放的文件会被跳过。</li>
    <li>导入的歌曲、选手和播放列表保存在<b>本设备中</b>。更新应用也不会消失。</li>
    <li>如果左下角显示「存储未固定」,安装为应用后数据就不易被清除。</li>
    <li>随时可以用左下角的 <b>?</b> 按钮查看本说明。</li></ul>`}
];
