# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ezlab.spec.ts >> 이지랩 서비스 통합 점검 (서버 / API / UI)
- Location: tests/ezlab.spec.ts:128:5

# Error details

```
Error: [파일] 설치 파일 응답 이상 (HTTP 403) → https://cdn.ezlab.im/tool/ezreader/ezReader_Setup_home.exe

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - generic [ref=e4]:
        - heading [level=1] [ref=e5]:
          - link [ref=e6] [cursor=pointer]:
            - /url: /tw
            - generic [ref=e7]:
              - img [ref=e8]
              - generic [ref=e9]: ezLab
        - navigation [ref=e10]:
          - list [ref=e11]:
            - listitem [ref=e12]:
              - button "下載" [ref=e16] [cursor=pointer]:
                - text: 下載
                - img [ref=e18]
            - listitem [ref=e20]:
              - button "部落格" [ref=e21] [cursor=pointer]
            - listitem [ref=e22]:
              - button "支援" [ref=e26] [cursor=pointer]:
                - text: 支援
                - img [ref=e28]
          - generic [ref=e30]:
            - generic [ref=e31]:
              - link "P 0P" [ref=e32] [cursor=pointer]:
                - /url: /tw/login?callbackUrl=%2Fpoint
                - generic [ref=e34]: P
                - generic [ref=e35]: 0P
              - link "登入" [ref=e36] [cursor=pointer]:
                - /url: /tw/login?callbackUrl=%2Fmypage
                - img [ref=e38]
                - generic [ref=e40]: 登入
            - button "CHN" [ref=e44] [cursor=pointer]:
              - img [ref=e46]
              - generic [ref=e50]: CHN
              - img [ref=e53]
    - main [ref=e55]:
      - generic [ref=e58]:
        - heading "使用者服務條款" [level=1] [ref=e59]
        - generic [ref=e60]:
          - button "使用者服務條款" [ref=e61] [cursor=pointer]
          - button "ezDown 服務條款" [ref=e62] [cursor=pointer]
        - generic [ref=e64]:
          - heading "ezLab 使用者服務條款" [level=1] [ref=e65]
          - paragraph [ref=e66]:
            - strong [ref=e67]: 施行日期：2026 年 11 月 23 日
          - paragraph [ref=e68]: 本條款旨在規範 Mobsoft Co., Ltd.（以下稱「本公司」）所提供之軟體及相關服務「ezLab」，就本公司與使用者間之權利、義務及責任事項所訂定之規則。
          - separator [ref=e69]
          - heading "第一條（目的）" [level=2] [ref=e70]
          - paragraph [ref=e71]: 本條款旨在明確規定使用者在使用本公司所提供之 ezLab 軟體及相關網路、行動服務時，本公司與使用者之間的權利、義務及責任事項。
          - heading "第二條（名詞定義）" [level=2] [ref=e72]
          - paragraph [ref=e73]: 本條款所使用之主要名詞，定義如下：
          - list [ref=e74]:
            - listitem [ref=e75]:
              - strong [ref=e76]: 「服務」
              - text: ：指使用者得透過 PC（Windows、macOS）或行動裝置（Android、iOS）安裝及使用之 ezLab 軟體，及與其相關之附加服務。
            - listitem [ref=e77]:
              - strong [ref=e78]: 「使用者」
              - text: ：指依本條款使用服務之會員及非會員。
            - listitem [ref=e79]:
              - strong [ref=e80]: 「會員」
              - text: ：指與本公司締結服務使用契約並取得電子郵件帳號者。於 ezLab 網站完成會員註冊後，即可整合使用 ezLab 內之所有軟體。會員得持續取得本公司資訊，並使用本公司提供之軟體服務、點數服務，以及合作夥伴所提供之服務（以下稱「合作服務」）。
            - listitem [ref=e81]:
              - strong [ref=e82]: 「非會員」
              - text: ：指未完成會員註冊而安裝或使用服務者。
            - listitem [ref=e83]:
              - strong [ref=e84]: 「電子郵件帳號」
              - text: ：指為識別會員及供會員使用服務，會員於會員註冊時所登錄之電子郵件地址。以社群登入方式註冊者，以該社群平台所提供之電子郵件地址作為帳號。以 Apple 登入並選擇「隱藏我的電子郵件」者，以 Apple 所核發之轉寄用電子郵件地址作為帳號。
            - listitem [ref=e85]:
              - strong [ref=e86]: 「密碼」
              - text: ：指使用一般電子郵件登入之會員，為確認其為與所取得電子郵件帳號相符之本人，並保護自身機密所自行設定之 8 至 20 位英文字母、數字及特殊符號之組合。
            - listitem [ref=e87]:
              - strong [ref=e88]: 「軟體」或「SW 服務」
              - text: ：指本公司所提供之安裝型程式（ezLab 軟體）及與其相關之一切內容。
            - listitem [ref=e89]:
              - strong [ref=e90]: 「社群登入」
              - text: ：指利用 Google、Apple 等外部平台帳號進行會員註冊及登入之方式。
            - listitem [ref=e91]:
              - strong [ref=e92]: 「點數服務」
              - text: ：指會員透過本公司之點數累積活動所累積之點數資料，及運用該點數之服務。
            - listitem [ref=e93]:
              - strong [ref=e94]: 「合作服務」
              - text: ：指本公司透過合作夥伴提供予會員之商品及服務。
            - listitem [ref=e95]:
              - strong [ref=e96]: 「廣告」
              - text: ：指由本公司或與本公司合作之廣告業者所提供，並刊登於服務內外之橫幅、彈出視窗等各種形式之廣告。
            - listitem [ref=e97]:
              - strong [ref=e98]: 「停止使用」
              - text: ：指本公司依本條款暫時限制會員使用服務。
            - listitem [ref=e99]:
              - strong [ref=e100]: 「終止」
              - text: ：指本公司或會員於使用服務後解除使用契約。
            - listitem [ref=e101]:
              - strong [ref=e102]: 「AI 功能」
              - text: ：指運用人工智慧技術，依使用者所輸入之提示詞（指令）、影像等，對內容進行辨識、擷取、翻譯，或生成、修正、合成、編輯之功能，並包含 ezLab 內各程式所提供之 AI 相關功能。各程式之具體 AI 功能項目，依第十三條辦理。
            - listitem [ref=e103]:
              - strong [ref=e104]: 「AI 產出物」
              - text: ：指透過 AI 功能所生成、擷取、翻譯或編輯之影像、文字等一切產出成果。
            - listitem [ref=e105]:
              - strong [ref=e106]: 「使用量」
              - text: ：指會員因使用服務而由本公司無償提供，或日後透過本公司所定方式（付費、點數兌換等）取得，並得用於 AI 功能等附加服務之使用額度。
          - heading "第三條（條款之效力及變更）" [level=2] [ref=e107]
          - list [ref=e108]:
            - listitem [ref=e109]: 本條款透過服務內公告或刊載於官方網站之方式通知使用者後，即發生效力。
            - listitem [ref=e110]: 本公司得在不違反相關法令之範圍內變更本條款，變更時至少提前 7 日公告。
            - listitem [ref=e111]: 若以對消費者不利之方式變更本條款，本公司應設 30 日緩衝期，並於首頁公告。
            - listitem [ref=e112]: 使用者若不同意變更後之條款，得終止使用契約。本公司依第 2 項或第 3 項公告時，已一併告知「於施行日前未表示拒絕者，視為同意變更後之條款」，而使用者未表示拒絕並繼續使用服務者，視為已同意變更後之條款。
          - heading "第四條（條款以外之準則）" [level=2] [ref=e113]
          - paragraph [ref=e114]: 本條款未規定之事項，依第十九條所定之準據法（包括大韓民國「約款規制法」、「電子商務等消費者保護法」、「資訊通信網法」、「個人資訊保護法」、「軟體振興法」等相關法令）、中華民國臺灣《消費者保護法》、《個人資料保護法》等強制規定，以及本公司之隱私權政策及服務營運政策辦理。
          - heading "第五條（使用契約之締結）" [level=2] [ref=e115]
          - heading "個人資料蒐集告知事項（依《個人資料保護法》第 8 條）" [level=3] [ref=e116]
          - table [ref=e117]:
            - rowgroup [ref=e118]:
              - row "告知項目 內容" [ref=e119]:
                - columnheader "告知項目" [ref=e120]
                - columnheader "內容" [ref=e121]
            - rowgroup [ref=e122]:
              - row "蒐集目的（法定目的代號） 040 行銷；069 契約、類似契約或其他法律關係事務；090 消費者、客戶管理與服務；135 資（通）訊服務；136 資（通）訊與資料庫管理" [ref=e123]:
                - cell "蒐集目的（法定目的代號）" [ref=e124]:
                  - strong [ref=e125]: 蒐集目的（法定目的代號）
                - cell "040 行銷；069 契約、類似契約或其他法律關係事務；090 消費者、客戶管理與服務；135 資（通）訊服務；136 資（通）訊與資料庫管理" [ref=e126]
              - row "個人資料類別 C001 辨識個人者（電子郵件地址）；C132 未分類之資訊（裝置識別資訊、廣告識別碼、應用程式使用紀錄）；使用 AI 功能時另含使用者自行上傳之影像及輸入之提示詞內容" [ref=e127]:
                - cell "個人資料類別" [ref=e128]:
                  - strong [ref=e129]: 個人資料類別
                - cell "C001 辨識個人者（電子郵件地址）；C132 未分類之資訊（裝置識別資訊、廣告識別碼、應用程式使用紀錄）；使用 AI 功能時另含使用者自行上傳之影像及輸入之提示詞內容" [ref=e130]
              - row "個人資料利用之期間、地區、對象及方式 依法令規定或契約存續期間（非會員自最後使用日起 1 年）；於中華民國臺灣地區境內、大韓民國及美國（見第十八條）；向本公司、受託者（委外處理業者）、經使用者同意之第三人及技術合作夥伴；以電子方式處理及利用" [ref=e131]:
                - cell "個人資料利用之期間、地區、對象及方式" [ref=e132]:
                  - strong [ref=e133]: 個人資料利用之期間、地區、對象及方式
                - cell "依法令規定或契約存續期間（非會員自最後使用日起 1 年）；於中華民國臺灣地區境內、大韓民國及美國（見第十八條）；向本公司、受託者（委外處理業者）、經使用者同意之第三人及技術合作夥伴；以電子方式處理及利用" [ref=e134]
              - row "當事人依法得行使之權利 依《個人資料保護法》第 3 條行使查詢或請求閱覽、請求製給複製本、請求補充或更正、請求停止蒐集/處理/利用及請求刪除等五項權利" [ref=e135]:
                - cell "當事人依法得行使之權利" [ref=e136]:
                  - strong [ref=e137]: 當事人依法得行使之權利
                - cell "依《個人資料保護法》第 3 條行使查詢或請求閱覽、請求製給複製本、請求補充或更正、請求停止蒐集/處理/利用及請求刪除等五項權利" [ref=e138]
              - row "不提供之影響 若拒絕提供必要資料，將無法完成會員註冊及使用相關服務；若拒絕提供 AI 功能所需之影像或提示詞，將無法使用該 AI 功能；拒絕廣告識別碼之蒐集或第三人提供，不影響服務之使用" [ref=e139]:
                - cell "不提供之影響" [ref=e140]:
                  - strong [ref=e141]: 不提供之影響
                - cell "若拒絕提供必要資料，將無法完成會員註冊及使用相關服務；若拒絕提供 AI 功能所需之影像或提示詞，將無法使用該 AI 功能；拒絕廣告識別碼之蒐集或第三人提供，不影響服務之使用" [ref=e142]
              - row "請求處理期限 本公司將於收到請求後 15 個營業日內完成處理並回覆" [ref=e143]:
                - cell "請求處理期限" [ref=e144]:
                  - strong [ref=e145]: 請求處理期限
                - cell "本公司將於收到請求後 15 個營業日內完成處理並回覆" [ref=e146]:
                  - text: 本公司將於收到請求後
                  - strong [ref=e147]: 15 個營業日
                  - text: 內完成處理並回覆
          - separator [ref=e148]
          - list [ref=e149]:
            - listitem [ref=e150]: 使用契約於會員依本公司所定程序同意本條款及個人資料蒐集、利用，並完成會員註冊後成立。
            - listitem [ref=e151]: 非會員安裝或首次執行軟體時，視為已同意本條款中適用於非會員之條項。
            - listitem [ref=e152]: 本公司提供下列會員註冊方式，並於會員註冊時蒐集必要之最低限度個人資料。
          - table [ref=e153]:
            - rowgroup [ref=e154]:
              - row "會員註冊方式 蒐集項目 蒐集來源 處理目的" [ref=e155]:
                - columnheader "會員註冊方式" [ref=e156]
                - columnheader "蒐集項目" [ref=e157]
                - columnheader "蒐集來源" [ref=e158]
                - columnheader "處理目的" [ref=e159]
            - rowgroup [ref=e160]:
              - row "社群登入（Google） 電子郵件地址 Google 會員識別、帳號建立及管理、服務使用" [ref=e161]:
                - cell "社群登入（Google）" [ref=e162]
                - cell "電子郵件地址" [ref=e163]
                - cell "Google" [ref=e164]
                - cell "會員識別、帳號建立及管理、服務使用" [ref=e165]
              - row "社群登入（Apple） 電子郵件地址 Apple 會員識別、帳號建立及管理、服務使用" [ref=e166]:
                - cell "社群登入（Apple）" [ref=e167]
                - cell "電子郵件地址" [ref=e168]
                - cell "Apple" [ref=e169]
                - cell "會員識別、帳號建立及管理、服務使用" [ref=e170]
              - row "一般電子郵件登入 電子郵件地址 使用者直接輸入 會員識別、帳號建立及管理、服務使用" [ref=e171]:
                - cell "一般電子郵件登入" [ref=e172]
                - cell "電子郵件地址" [ref=e173]
                - cell "使用者直接輸入" [ref=e174]
                - cell "會員識別、帳號建立及管理、服務使用" [ref=e175]
          - paragraph [ref=e176]: ※ 透過社群登入方式完成會員註冊時，本公司僅蒐集及儲存電子郵件資訊，不蒐集社群平台所提供之其他資訊。
          - list [ref=e177]:
            - listitem [ref=e178]: 以社群登入方式註冊時，使用者須經由該平台之驗證程序，同意向本公司提供所需之最低限度資訊（電子郵件地址）。
            - listitem [ref=e179]:
              - text: 本公司於下列情形得限制會員註冊：
              - list [ref=e180]:
                - listitem [ref=e181]: 盜用他人身分或填寫虛偽資料
                - listitem [ref=e182]: 以違反法令或公共秩序為目的之申請
                - listitem [ref=e183]: 因技術障礙致無法提供服務
            - listitem [ref=e184]: 未滿 14 歲之兒童不得註冊會員。
          - heading "第六條（服務之提供及變更）" [level=2] [ref=e185]
          - list [ref=e186]:
            - listitem [ref=e187]:
              - text: 本公司提供使用者下列服務：
              - list [ref=e188]:
                - listitem [ref=e189]: ezLab 軟體及相關功能
                - listitem [ref=e190]: 自動更新、備份及同步功能
                - listitem [ref=e191]: 內容及廣告服務
                - listitem [ref=e192]: 其他本公司所定之附加服務
            - listitem [ref=e193]: 本公司得因提升服務品質、改善功能、變更政策等需要而變更服務。
            - listitem [ref=e194]: 本公司得於事先公告後，中止服務之一部或全部。
            - listitem [ref=e195]: 服務變更或中止致使用者受有不利益時，本公司得訂定相應之補償措施。
          - heading "第七條（軟體之安裝及刪除）" [level=2] [ref=e196]
          - list [ref=e197]:
            - listitem [ref=e198]: 使用者得依本公司所定程序安裝軟體，並得隨時透過 Windows 之控制台（設定 ＞ 應用程式）、macOS 之「應用程式」檔案夾、行動裝置之應用程式管理選單等予以刪除。
            - listitem [ref=e199]: 本公司為提升軟體品質及強化資訊安全，得提供自動更新功能。
            - listitem [ref=e200]: 本公司為消除資安漏洞、改善功能及確保服務穩定性，得就 ezManager（指本公司用以支援 ezLab 內多項軟體整合更新及管理之程式）及 ezLab 系列軟體提供自動更新功能。自動更新得以於使用者裝置下載並安裝新版本之方式進行，更新可能導致部分系統需求變更。本公司於實施涉及系統需求變更之更新前，將透過服務畫面或應用程式通知事先告知。
            - listitem [ref=e201]: 使用者得於 ezManager 設定畫面停用自動更新。惟停用自動更新時，可能因未套用資安修補程式而產生資安風險、無法使用新功能，或與部分服務發生相容性問題，因此所生之服務限制等不利益，由使用者自行承擔。
            - listitem [ref=e202]: 於不支援 ezManager 之環境（如 macOS）或透過應用程式商店安裝之軟體，其更新依該軟體之更新功能或應用程式商店（App Store、Google Play 等）所提供之方式辦理。
          - heading "第七條之一（透過應用程式商店使用）" [level=2] [ref=e203]
          - list [ref=e204]:
            - listitem [ref=e205]: 使用者透過 Apple App Store、Google Play 等應用程式商店下載軟體者，除本條款外，並適用該應用程式商店業者之服務條款及政策。
            - listitem [ref=e206]: 本條款係由本公司與使用者締結，Apple Inc.、Google LLC 等應用程式商店業者非本條款之當事人。軟體及其內容、維護及客戶支援之責任，由本公司負擔。
          - heading "第八條（廣告及附加功能之提供）" [level=2] [ref=e207]
          - list [ref=e208]:
            - listitem [ref=e209]: 本公司得於服務內外提供橫幅、彈出視窗等各種形式之廣告及內容推薦功能。
            - listitem [ref=e210]: 廣告係為確保服務營運及維護所需財源，使用者得予以拒絕。
            - listitem [ref=e211]: 使用者點擊廣告或選擇安裝型附加內容時，可能連結至第三人網站，此時適用該網站之服務條款及隱私權政策。
            - listitem [ref=e212]: 未經使用者明示同意，本公司不會自動執行加入我的最愛、變更首頁等行為。
            - listitem [ref=e213]: 本公司為分析應用程式安裝與流入來源、衡量廣告成效、區分重複使用者、指定及排除廣告對象，得使用行動裝置之廣告識別碼（Android ADID、iOS IDFA）；經使用者同意時，得為指定及排除廣告對象之目的，將廣告識別碼提供予第三人。具體蒐集項目、接收者、保有期間及拒絕方式，依「個人資料保護聲明暨隱私權政策」辦理，使用者得隨時於裝置設定中限制廣告識別碼之使用。
            - listitem [ref=e214]: 與本公司合作之廣告業者所提供廣告之內容，及廣告所示之商品、服務，由該廣告業者及廣告主提供及管理，本公司不管理或介入其內容。使用者因使用該廣告或與廣告主交易所生之損害，本公司不負賠償責任。但因本公司故意或重大過失所致者，不在此限。
          - heading "第九條（使用者之義務）" [level=2] [ref=e215]
          - paragraph [ref=e216]: 使用者不得為下列行為：
          - list [ref=e217]:
            - listitem [ref=e218]: 盜用他人個人資料或登錄虛偽資訊之行為
            - listitem [ref=e219]: 妨礙服務營運或未經授權存取本公司系統之行為
            - listitem [ref=e220]: 逆向工程、反編譯、竄改等程式分析行為
            - listitem [ref=e221]: 侵害本公司或第三人智慧財產權之行為
            - listitem [ref=e222]: 違反法令或悖於公序良俗之行為
            - listitem [ref=e223]: 未經本人同意，將他人之肖像、姓名、聲音等輸入 AI 功能，或利用其進行編輯、合成之行為
            - listitem [ref=e224]: 未取得正當權限，將含有他人個人資料（身分證件、文件等）之內容輸入 AI 功能之行為
            - listitem [ref=e225]: 以性化或剝削未成年人為目的使用 AI 功能之行為
            - listitem [ref=e226]: 以冒充特定人或毀損其名譽、侮辱、誹謗為目的生成 AI 產出物之行為
            - listitem [ref=e227]: 以散布不實資訊或加害他人為目的使用 AI 功能之行為
            - listitem [ref=e228]: 其他違反本公司所定 AI 功能營運政策之行為
          - paragraph [ref=e229]: 使用者違反本條時，本公司得未經事先通知刪除違規內容（AI 產出物等），並得視違規程度及次數，採取警告、停止使用或終止使用契約等措施。
          - heading "第十條（本公司之義務）" [level=2] [ref=e230]
          - list [ref=e231]:
            - listitem [ref=e232]: 本公司盡最大努力提供穩定之服務，並為保護個人資料維持資訊安全系統。
            - listitem [ref=e233]: 未經同意，本公司不將使用者之個人資料提供予第三人。但依相關法令規定者，不在此限。
            - listitem [ref=e234]: 本公司為改善服務及支援客戶，對使用者之詢問誠實回應。
          - heading "第十一條（個人資料之保護）" [level=2] [ref=e235]
          - list [ref=e236]:
            - listitem [ref=e237]: 本公司依中華民國臺灣《個人資料保護法》及大韓民國「個人資訊保護法」等相關法令，合法蒐集及利用提供服務所必要之最低限度個人資料。
            - listitem [ref=e238]: 個人資料之具體處理內容依另行訂定之**「個人資料保護聲明暨隱私權政策」**辦理。
            - listitem [ref=e239]: 本公司於會員註冊及登入時蒐集電子郵件地址，並將透過社群登入蒐集之電子郵件資訊，僅用於會員識別及提供服務之目的。此外，本公司得於 PC 程式（Windows、macOS）及行動應用程式使用過程中蒐集裝置識別資訊、廣告識別碼及應用程式使用、錯誤診斷資訊，具體蒐集項目及利用目的依「個人資料保護聲明暨隱私權政策」辦理。
            - listitem [ref=e240]: 個人資料保存期間屆滿或目的達成時，本公司將立即予以銷毀。
          - heading "第十二條（智慧財產權）" [level=2] [ref=e241]
          - list [ref=e242]:
            - listitem [ref=e243]: 本公司所提供之服務、內容、軟體等之著作權及其他智慧財產權，均歸屬於本公司。
            - listitem [ref=e244]: 使用者不得在未取得本公司事先同意之情況下，對透過使用服務所取得之資訊進行複製、散布、傳輸或張貼。
            - listitem [ref=e245]: 透過 AI 功能所生成之成果（AI 產出物），其權利於相關法令允許之範圍內歸屬於使用者，使用者得於本條款所定限制範圍內為個人及商業利用。惟 AI 產出物之權利歸屬及保護範圍，得因相關法令之制定、修正及管轄權而有不同。
            - listitem [ref=e246]: 本公司就使用者所輸入之提示詞、影像及據此生成之 AI 產出物，不主張著作權等所有權。
          - heading "第十三條（AI 功能之使用及使用量管理）" [level=2] [ref=e247]
          - list [ref=e248]:
            - listitem [ref=e249]:
              - text: 本公司得於 ezLab 內之程式，依使用者所輸入之提示詞、影像等，提供對內容進行辨識、翻譯、擷取或生成、編輯之 AI 功能。
              - strong [ref=e250]: 目前提供 AI 功能之程式及功能如下，本公司得增加或變更提供 AI 功能之程式。
          - table [ref=e251]:
            - rowgroup [ref=e252]:
              - row "程式 AI 功能 功能說明" [ref=e253]:
                - columnheader "程式" [ref=e254]
                - columnheader "AI 功能" [ref=e255]
                - columnheader "功能說明" [ref=e256]
            - rowgroup [ref=e257]:
              - row "ezCapture AI 翻譯 將影像內之文字自動翻譯為所需語言" [ref=e258]:
                - cell "ezCapture" [ref=e259]
                - cell "AI 翻譯" [ref=e260]
                - cell "將影像內之文字自動翻譯為所需語言" [ref=e261]
              - row "ezCapture OCR 擷取影像中之文字並轉換為文字資料" [ref=e262]:
                - cell "ezCapture" [ref=e263]
                - cell "OCR" [ref=e264]
                - cell "擷取影像中之文字並轉換為文字資料" [ref=e265]
              - row "ezCapture 背景移除 自動移除影像之背景" [ref=e266]:
                - cell "ezCapture" [ref=e267]
                - cell "背景移除" [ref=e268]
                - cell "自動移除影像之背景" [ref=e269]
              - row "ezCapture AI 提示詞 於輸入欄直接輸入指令以要求 AI 處理" [ref=e270]:
                - cell "ezCapture" [ref=e271]
                - cell "AI 提示詞" [ref=e272]
                - cell "於輸入欄直接輸入指令以要求 AI 處理" [ref=e273]
          - list [ref=e274]:
            - listitem [ref=e275]: 使用 AI 功能需具備使用量。各程式、各功能之扣除使用量，依會員類型（已登入／未登入）之提供量及重置週期等細節事項，由本公司訂定並於服務內另行公告。
            - listitem [ref=e276]: 本公司日後得推出透過付費或點數兌換等方式額外取得使用量之機制，推出時將於服務內另行公告取得方式、有效期間等細節事項。本公司如推出付費取得使用量之方式，將一併依中華民國臺灣《消費者保護法》及大韓民國「電子商務等消費者保護法」訂定並公告解除契約及退費相關事項。
            - listitem [ref=e277]: 使用量僅限會員本人使用，不得讓與、買賣他人或為其他類似行為。
            - listitem [ref=e278]: 使用者違反第九條各款等，以不正當方式使用 AI 功能之要求經反覆確認時，本公司得斟酌違規次數，於一定期間停止該使用者之 AI 功能使用。此時，本公司將通知使用者停止使用之事由及期間，使用者得依本公司所定程序（電子郵件等）提出異議。
            - listitem [ref=e279]: AI 功能得透過本公司所使用之外部技術合作夥伴（AI 引擎供應商）提供，並可能因該技術合作夥伴之事由而發生服務延遲、變更或暫時中止。各程式之技術合作夥伴相關事項，依**「個人資料保護聲明暨隱私權政策」**辦理。
            - listitem [ref=e280]: 第 1 項之 AI 功能中，AI 提示詞等生成或編輯影像、文字之功能，係以生成式人工智慧為基礎提供。本公司依大韓民國「人工智慧發展與建立信賴基礎等基本法」等相關法令，於服務畫面事先告知此一事實，並於必要時以產出物檔案之中繼資料等可確認之方式，標示 AI 產出物係由人工智慧生成。
          - heading "第十四條（免責條款）" [level=2] [ref=e281]
          - list [ref=e282]:
            - listitem [ref=e283]: 本公司對於因天然災害、系統障礙、通訊中斷等不可抗力事由所致之服務中斷，不承擔賠償責任。但因本公司故意或重大過失所致者，不在此限。
            - listitem [ref=e284]: 對於因使用者可歸責事由所致之損害，本公司不承擔賠償責任。但因本公司故意或重大過失所致者，不在此限。
            - listitem [ref=e285]: 本公司不介入使用者之間或使用者與第三人之間所發生之糾紛，並不對此所致之損害負賠償責任。但因本公司故意或重大過失所致者，不在此限。
            - listitem [ref=e286]: 本公司不保證 AI 產出物之正確性、完整性、可靠性及對特定目的之適合性，對使用者未充分檢視即使用 AI 產出物所生之損害，不負賠償責任。但因本公司故意或重大過失所致者，不在此限。
            - listitem [ref=e287]: 本公司對於因第十三條所定技術合作夥伴之事由，致 AI 功能全部或一部發生延遲、中止或變更之情形，不負賠償責任。但因本公司故意或重大過失所致者，不在此限。
            - listitem [ref=e288]:
              - strong [ref=e289]: 限制
              - text: ：本條各項免責規定，不限制使用者依中華民國臺灣《消費者保護法》等強制規定所享有之權利。
          - heading "第十五條（服務終止及契約解除）" [level=2] [ref=e290]
          - list [ref=e291]:
            - listitem [ref=e292]: 使用者得隨時申請會員退出，本公司將於相關法令規定之範圍內即時處理。
            - listitem [ref=e293]: 若使用者違反本條款或從事違法行為，本公司得於事先通知後終止使用契約。
            - listitem [ref=e294]: 會員退出時，所持有之點數即行消滅，本公司將以電子郵件告知點數消滅相關事項。
          - heading "第十六條（爭議解決）" [level=2] [ref=e295]
          - list [ref=e296]:
            - listitem [ref=e297]: 本公司與使用者應努力以協商方式圓滿解決因使用服務所生之爭議。
            - listitem [ref=e298]: 依前項協商仍未能解決爭議時，依第十九條所定之管轄法院提起訴訟。
            - listitem [ref=e299]: 依中華民國臺灣《消費者保護法》等強制規定，臺灣居住之消費者得向臺灣管轄法院提起訴訟之權利，不因本條受限制。
          - heading "第十七條（點數制度）" [level=2] [ref=e300]
          - list [ref=e301]:
            - listitem [ref=e302]:
              - text: 本公司得依使用者之服務使用情形，無償給予點數。點數係本公司提供之服務優惠，不得兌換為現金。點數分為下列各款：
              - list [ref=e303]:
                - listitem [ref=e304]:
                  - strong [ref=e305]: 使用性點數
                  - text: ：使用者在服務內使用程式，並符合本公司所定條件時，自動累積之點數。
                - listitem [ref=e306]:
                  - strong [ref=e307]: 活動性點數
                  - text: ：使用者完成會員註冊、首次安裝等本公司所定特定活動時，發放之點數。
            - listitem [ref=e308]:
              - text: 點數之有效期限如下，本公司得變更有效期限。惟有效期限之變更僅適用於變更後所累積之點數，已累積之點數仍適用變更前之有效期限。但依相關法令規定，變更不可避免者，不在此限。
              - list [ref=e309]:
                - listitem [ref=e310]:
                  - strong [ref=e311]: 使用性點數
                  - text: ：自累積日起 1 年
                - listitem [ref=e312]:
                  - strong [ref=e313]: 活動性點數
                  - text: ：自累積日起 6 個月
            - listitem [ref=e314]: 使用者於登入前亦得累積點數，惟登入時該點數歸屬於所登入之帳號。
            - listitem [ref=e315]: 以同一帳號登入 2 台以上裝置時，點數之每日累積上限以帳號為基準合併適用。
            - listitem [ref=e316]: 於非會員狀態所累積之點數，於刪除程式時即行消滅，本公司將透過服務畫面或相關說明事先告知。
            - listitem [ref=e317]: 點數不得逾本公司所定每日累積上限及最高累積上限而發放，具體基準依營運政策辦理，本公司將透過服務畫面或公告事項予以說明。
            - listitem [ref=e318]: 同一人使用多個社群帳號時，於帳號連結時僅合併計算使用性點數，活動性點數不予合併。
            - listitem [ref=e319]: 使用者以使用自動化程式、盜用他人帳號、建立多個帳號、未經授權使用他人資訊、異常連線等不正當方式累積、取得或使用點數時，本公司得視不正行為之程度及次數，於合理範圍內採取回收點數、限制點數累積及使用、限制帳號使用等措施。
            - listitem [ref=e320]: 點數得依本公司所定程序兌換為合作夥伴提供之商品或服務，兌換方式、有效期限及詳細條件得於服務畫面確認。兌換過程中之本人驗證及商品寄送，係於合作夥伴提供之畫面進行，並依合作夥伴之政策辦理。此時，合作夥伴所提供商品或服務之責任由該合作夥伴負擔，除依相關法令認定本公司應負責任者外，本公司不就此負責。
            - listitem [ref=e321]: 點數不得兌現、讓與或退費，已使用之點數原則上不予退費。但因本公司故意或重大過失所致者，依相關法令處理。
            - listitem [ref=e322]: 本公司得變更點數之發放基準、累積上限、兌換比率等點數政策，變更時將事先透過服務畫面或公告事項予以說明。
            - listitem [ref=e323]:
              - text: 推薦碼制度依下列各款辦理：
              - list [ref=e324]:
                - listitem [ref=e325]: 會員於服務註冊時得輸入推薦碼一次為限，註冊完成後不得新增、變更或刪除。
                - listitem [ref=e326]: 受推薦之次數不設限制，惟本公司得依營運政策另行訂定推薦次數之限制基準。
                - listitem [ref=e327]: 因輸入推薦碼或推薦而累積之點數，其發放條件、發放時點及發放點數依本公司政策另行訂定，並透過服務畫面或公告事項予以說明。
                - listitem [ref=e328]: 會員得透過個人專頁確認本人之推薦碼，本公司得依營運政策變更推薦碼之顯示方式及發放基準。
                - listitem [ref=e329]: 本公司得依營運政策及服務提供狀況變更或中止推薦制度，於變更或中止前所累積之點數，得依本條款及營運政策使用。
            - listitem [ref=e330]: 本公司日後得推出將會員所持有點數轉換為使用量之功能，推出時將於服務內另行公告轉換比率、購買單位及詳細使用方式。
          - heading "第十八條（個人資料國際傳輸）" [level=2] [ref=e331]
          - paragraph [ref=e332]: 依《個人資料保護法》第二十一條規定，本公司就個人資料之國際傳輸，告知使用者下列事項：
          - table [ref=e333]:
            - rowgroup [ref=e334]:
              - row "告知項目 內容" [ref=e335]:
                - columnheader "告知項目" [ref=e336]
                - columnheader "內容" [ref=e337]
            - rowgroup [ref=e338]:
              - row "傳輸目的地國家 大韓民國（韓國）、美利堅合眾國（美國）" [ref=e339]:
                - cell "傳輸目的地國家" [ref=e340]:
                  - strong [ref=e341]: 傳輸目的地國家
                - cell "大韓民國（韓國）、美利堅合眾國（美國）" [ref=e342]
              - row "接收方名稱 韓國：Mobsoft Co., Ltd.（本公司）、AB180 Inc.（Airbridge）及 Enliple Inc.（Tune720）（以上為受託者）、Mindsoft Lab Co., Ltd.（經使用者同意之第三人）／美國：Google LLC（含 Firebase Analytics、Crashlytics）、Cedar Lake Ventures, Inc.（Pixian）、Amazon Web Services, Inc." [ref=e343]:
                - cell "接收方名稱" [ref=e344]:
                  - strong [ref=e345]: 接收方名稱
                - cell "韓國：Mobsoft Co., Ltd.（本公司）、AB180 Inc.（Airbridge）及 Enliple Inc.（Tune720）（以上為受託者）、Mindsoft Lab Co., Ltd.（經使用者同意之第三人）／美國：Google LLC（含 Firebase Analytics、Crashlytics）、Cedar Lake Ventures, Inc.（Pixian）、Amazon Web Services, Inc." [ref=e346]
              - row "傳輸個人資料項目 電子郵件地址、服務使用記錄（連線 IP、Cookie、使用記錄、連線裝置資訊）；使用 PC 程式及行動應用程式時另含裝置識別資訊、廣告識別碼（Android ADID、iOS IDFA）、使用者 ID（電子郵件雜湊值）、應用程式使用事件紀錄、應用程式當機紀錄；使用 AI 功能時另含上傳、編輯之影像及輸入之提示詞文字；提供予 Mindsoft Lab Co., Ltd. 者，限於 Android 廣告識別碼（ADID）" [ref=e347]:
                - cell "傳輸個人資料項目" [ref=e348]:
                  - strong [ref=e349]: 傳輸個人資料項目
                - cell "電子郵件地址、服務使用記錄（連線 IP、Cookie、使用記錄、連線裝置資訊）；使用 PC 程式及行動應用程式時另含裝置識別資訊、廣告識別碼（Android ADID、iOS IDFA）、使用者 ID（電子郵件雜湊值）、應用程式使用事件紀錄、應用程式當機紀錄；使用 AI 功能時另含上傳、編輯之影像及輸入之提示詞文字；提供予 Mindsoft Lab Co., Ltd. 者，限於 Android 廣告識別碼（ADID）" [ref=e350]
              - row "傳輸目的 會員管理、服務提供、品質改善；分析應用程式安裝與流入來源、衡量廣告成效、應用程式使用統計分析及當機、錯誤診斷；經使用者同意時之指定及排除廣告對象；AI 功能（OCR、翻譯、背景移除、AI 提示詞）之處理及影像儲存" [ref=e351]:
                - cell "傳輸目的" [ref=e352]:
                  - strong [ref=e353]: 傳輸目的
                - cell "會員管理、服務提供、品質改善；分析應用程式安裝與流入來源、衡量廣告成效、應用程式使用統計分析及當機、錯誤診斷；經使用者同意時之指定及排除廣告對象；AI 功能（OCR、翻譯、背景移除、AI 提示詞）之處理及影像儲存" [ref=e354]
              - row "保有及利用期間 至會員退出為止（Enliple Inc.：至會員退出或委託契約終止時；Mindsoft Lab Co., Ltd.：自提供日起 180 日）；AI 功能影像自上傳起保存 7 日，逾期以資料夾為單位銷毀；Pixian 處理之影像及處理結果於上傳 2 週後失效（詳見隱私權政策）" [ref=e355]:
                - cell "保有及利用期間" [ref=e356]:
                  - strong [ref=e357]: 保有及利用期間
                - cell "至會員退出為止（Enliple Inc.：至會員退出或委託契約終止時；Mindsoft Lab Co., Ltd.：自提供日起 180 日）；AI 功能影像自上傳起保存 7 日，逾期以資料夾為單位銷毀；Pixian 處理之影像及處理結果於上傳 2 週後失效（詳見隱私權政策）" [ref=e358]
              - row "安全維護措施 加密儲存、存取控制、依內部安全管理計畫辦理；與接收方訂有個人資料處理協議，要求其依同等安全標準保護個人資料" [ref=e359]:
                - cell "安全維護措施" [ref=e360]:
                  - strong [ref=e361]: 安全維護措施
                - cell "加密儲存、存取控制、依內部安全管理計畫辦理；與接收方訂有個人資料處理協議，要求其依同等安全標準保護個人資料" [ref=e362]
              - row "當事人得行使之權利 依《個人資料保護法》第 3 條，得請求停止傳輸或行使相關權利，惟因 AI 功能之核心處理係由境外技術合作夥伴提供，拒絕傳輸時該 AI 功能之使用將受限制或無法使用；向 Mindsoft Lab Co., Ltd. 之提供，得拒絕或隨時撤回同意，不影響服務之使用" [ref=e363]:
                - cell "當事人得行使之權利" [ref=e364]:
                  - strong [ref=e365]: 當事人得行使之權利
                - cell "依《個人資料保護法》第 3 條，得請求停止傳輸或行使相關權利，惟因 AI 功能之核心處理係由境外技術合作夥伴提供，拒絕傳輸時該 AI 功能之使用將受限制或無法使用；向 Mindsoft Lab Co., Ltd. 之提供，得拒絕或隨時撤回同意，不影響服務之使用" [ref=e366]
          - paragraph [ref=e367]: 本公司已確認大韓民國具備與中華民國相當之個人資料保護水準，並依《個人資料保護法》第二十一條規定，以下列方式確保傳輸安全：與接收方簽訂個人資料處理協議，要求其依本公司安全維護標準辦理。
          - paragraph [ref=e368]:
            - text: 如對個人資料國際傳輸有疑問，請聯絡：
            - link "dev.info@ezlab.im" [ref=e369] [cursor=pointer]:
              - /url: mailto:dev.info@ezlab.im
          - heading "第十九條（準據法及管轄）" [level=2] [ref=e370]
          - list [ref=e371]:
            - listitem [ref=e372]:
              - strong [ref=e373]: 準據法
              - text: ：本條款除應適用中華民國臺灣《消費者保護法》、《個人資料保護法》等強制規定者外，以大韓民國法律為準據法解釋及適用。
            - listitem [ref=e374]:
              - strong [ref=e375]: 管轄法院
              - text: ：因本條款所生之爭議，以大韓民國首爾中央地方法院為第一審合意管轄法院。惟依中華民國臺灣《消費者保護法》等強制規定，臺灣居住之消費者得向臺灣管轄法院提起訴訟之權利不受本條限制。
            - listitem [ref=e376]:
              - strong [ref=e377]: 消費者保護優先
              - text: ：臺灣居住之消費者使用者，依《消費者保護法》及相關強制法規所享有之保護，優先於本條款適用。
          - separator [ref=e378]
          - heading "軟體相關資訊" [level=2] [ref=e379]
          - heading "執行環境" [level=3] [ref=e380]
          - list [ref=e381]:
            - listitem [ref=e382]:
              - strong [ref=e383]: 支援作業系統
              - text: ：Windows 10 以上／macOS（各程式之支援版本請參閱下載頁面）
            - listitem [ref=e384]:
              - strong [ref=e385]: 支援瀏覽器
              - text: ：Chrome（建議）、Edge、Safari
            - listitem [ref=e386]: 於部分作業系統及瀏覽器中，可能因電腦之固有特性致「軟體」無法正常運作。
          - heading "轉散布規定" [level=3] [ref=e387]
          - list [ref=e388]:
            - listitem [ref=e389]: 本「軟體」未經本公司事先許可，在任何情況下均不得轉散布。
            - listitem [ref=e390]: 未獲本公司事先許可，以引導「使用者」流入為目的之搜尋引擎關鍵字廣告或其他商業目的轉散布者，應承擔由此產生之一切民事、刑事責任。
            - listitem [ref=e391]: 縱屬本公司許可之轉散布，若以許可目的或用途以外之方式轉散布，本公司得隨時撤回該許可，受許可之當事人並應負相應法律責任。
            - listitem [ref=e392]: 軟體必須以未經變更或竄改之安裝檔案進行散布；禁止改作、逆向工程、反編譯或反組譯。
          - heading "著作權資訊" [level=3] [ref=e393]
          - paragraph [ref=e394]: 「軟體」之著作權歸屬於 Mobsoft Co., Ltd.。
          - separator [ref=e395]
          - heading "【附則】" [level=2] [ref=e396]
          - paragraph [ref=e397]: 本條款自 2026 年 11 月 23 日起施行。
          - paragraph [ref=e398]: 原條款自本條款施行之日起同時失效。
        - button "2026.11.23" [ref=e403] [cursor=pointer]:
          - generic [ref=e404]: 2026.11.23
          - img [ref=e406]
    - contentinfo [ref=e408]:
      - generic [ref=e409]:
        - link "Mobsoft" [ref=e411] [cursor=pointer]:
          - /url: /tw
          - img "Mobsoft" [ref=e412]
        - generic [ref=e413]:
          - paragraph [ref=e414]:
            - generic [ref=e415]: Mobsoft
            - generic [ref=e416]: "|"
            - generic [ref=e417]: "代表 : Jaeyeon kim"
            - generic [ref=e418]: "|"
            - generic [ref=e419]: "統一編號 : 430-87-02743"
            - generic [ref=e420]: "|"
            - generic [ref=e421]: "地址 : 首爾特別市九老區數位路272，5樓511號"
          - paragraph [ref=e422]:
            - generic [ref=e423]: "通訊販賣業申報 : 2023-首爾九老-0243"
            - generic [ref=e424]: "|"
            - generic [ref=e425]: "傳真 : 02-865-6845"
            - generic [ref=e426]: "|"
            - generic [ref=e427]: "電子郵件 : support@ezlab.im"
            - generic [ref=e428]: "|"
            - generic [ref=e429]: "Tel. : +82-70-4477-3078"
          - paragraph [ref=e430]: Copyright © Mobsoft. All Right Reserved.
        - generic [ref=e431]:
          - link "公司介紹" [ref=e432] [cursor=pointer]:
            - /url: https://mobsoft.net/
          - generic [ref=e433]: "|"
          - link "個人資料保護聲明暨隱私權政策" [ref=e434] [cursor=pointer]:
            - /url: /tw/term/47
          - generic [ref=e435]: "|"
          - link "使用者服務條款" [ref=e436] [cursor=pointer]:
            - /url: /tw/term/43
    - generic:
      - button "맨 위로 이동":
        - img
  - alert [ref=e437]
```

# Test source

```ts
  2264 |         for (const m of body.matchAll(/https:\/\/[^"'\\\s]+?\.(?:exe|apk|zip|dmg|msi|pkg)/gi)) fileUrls.add(m[0]);
  2265 |       } catch {
  2266 |         warnCount++;
  2267 |         const ts = kstNow();
  2268 |         console.log(`[WARN][파일][${lang}] 도구 정보 API 접근 불가 ${infoUrl}`);
  2269 |         await recordIssue({ step: 'STEP4-1·파일URL', type: '파일', lang, url: infoUrl, status: 0, responseTime: 0, symptom: '설치 파일 목록 API 접근 불가 — 파일 검증 불가', timestamp: ts, severity: 'WARN' });
  2270 |       }
  2271 |     }
  2272 | 
  2273 |     // 커버리지 0을 조용히 통과시키지 않는다 — 이게 기존 미탐의 본질이었다.
  2274 |     if (fileUrls.size === 0) {
  2275 |       warnCount++;
  2276 |       const ts = kstNow();
  2277 |       const symptom = '설치 파일 URL을 한 건도 수집하지 못함 — 파일 서버 점검 커버리지 0';
  2278 |       console.log(`[WARN][파일] ${symptom} @ ${ts}`);
  2279 |       await recordIssue({ step: 'STEP4-1·파일URL', type: '파일', lang: '-', url: `${baseUrl}/api/tools/info`, status: 0, responseTime: 0, symptom, timestamp: ts, severity: 'WARN' });
  2280 |       return;
  2281 |     }
  2282 | 
  2283 |     // 모바일 전용 제품은 데스크톱 설치 파일 검증 대상이 아니다 — 검사 전에 걸러 SKIP 으로 남긴다.
  2284 |     for (const fileUrl of [...fileUrls]) {
  2285 |       const m = mobileOnly(fileUrl);
  2286 |       if (m) {
  2287 |         fileUrls.delete(fileUrl);
  2288 |         recordPolicySkip('STEP4-1·파일URL', m.product, fileUrl, m.reason);
  2289 |       }
  2290 |     }
  2291 |     console.log(`[INFO][파일] 설치 파일 ${fileUrls.size}건 수집 — HEAD/Range로 존재 확인`);
  2292 |     for (const fileUrl of fileUrls) {
  2293 |       if (budgetHit('STEP4-1·파일검증')) { console.log('[SKIP][파일] 시간 예산 초과 — 이후 파일 건너뜀'); break; }
  2294 |       const name = fileUrl.split('/').pop() ?? fileUrl;
  2295 |       let status = 0;
  2296 |       let note = '';
  2297 |       let fileRetrySkipped: 'budget' | undefined;
  2298 |       try {
  2299 |         // HEAD는 본문을 받지 않아 안전하다 — 1차로 여기서 판정한다.
  2300 |         const head = await page.request.head(fileUrl, { headers: headersFor(fileUrl), timeout: 8000 });
  2301 |         status = head.status();
  2302 |         // 설치 파일 주소가 200 + text/html 이면 CDN·웹서버가 없는 파일에 오류/폴백 페이지를 준 것이다
  2303 |         // (영상 검사 STEP 4-2 와 같은 기준). 파일이 있는 것으로 보면 안 된다.
  2304 |         const headType = String(head.headers()['content-type'] ?? '');
  2305 |         if ((status === 200 || status === 206) && /^text\/html/i.test(headType)) {
  2306 |           note = `파일이 아닌 응답 (HTTP ${status}, Content-Type: ${headType})`;
  2307 |           status = 0;
  2308 |         } else if (status !== 200 && status !== 206) {
  2309 |           // HEAD를 막는 CDN(405/403)일 수 있어 Range로 재확인한다. 본문 버퍼링을 피하려고
  2310 |           // page.request.get이 아니라 스트리밍 프로브를 쓴다(206 아니면 헤더 시점에 연결 파기).
  2311 |           let probe = await probeFileRange(fileUrl, headersFor(fileUrl));
  2312 |           // Range 프로브에 한해 5xx·응답없음(0)만 2초 후 1회 재시도 — 4xx(권한·존재)는 즉시 확정.
  2313 |           if (probe.status === 0 || probe.status >= 500) {
  2314 |             const delay = retryDelayMs(1);
  2315 |             if (!retryBudgetOk(delay, 8000)) {
  2316 |               fileRetrySkipped = 'budget';
  2317 |               probe = { ...probe, note: (probe.note ? probe.note + ' · ' : '') + '재시도 생략(예산 부족)' };
  2318 |             } else {
  2319 |               await page.waitForTimeout(delay);
  2320 |               const firstProbe = probe;
  2321 |               probe = await probeFileRange(fileUrl, headersFor(fileUrl));
  2322 |               if (probe.status === 206 || probe.status === 200) {
  2323 |                 intermittentRecoveries.push({ step: 'STEP4-1·파일URL', type: '파일', lang: '-', url: fileUrl, status: probe.status, responseTime: 0, symptom: `파일 Range 간헐 실패 후 재시도 회복 (최초 ${firstProbe.status === 0 ? '응답 없음' : `HTTP ${firstProbe.status}`})`, timestamp: kstNow(), severity: 'INFO' });
  2324 |               }
  2325 |             }
  2326 |           }
  2327 |           const rangeOk = /^bytes\s+0-0\/\d+/i.test(probe.contentRange);
  2328 |           // bytes=0-0 은 정확히 1바이트가 와야 한다. 2바이트 이상이면 서버가 Range를 제대로
  2329 |           // 지키지 않은 것이라 '앞 1바이트만 받았다'는 전제가 깨진다 → 정상으로 보지 않는다.
  2330 |           if (probe.status === 206 && rangeOk && probe.bytes === 1) {
  2331 |             status = 206;
  2332 |             note = 'Range 확인 (1B 수신)';
  2333 |           } else if (probe.status === 206) {
  2334 |             // 206인데 Content-Range가 깨졌거나 수신량이 1바이트가 아니면 파일 존재를 확인한 게 아니다.
  2335 |             status = 0;
  2336 |             note = !rangeOk ? `Content-Range 형식 이상: "${probe.contentRange || '(없음)'}"`
  2337 |                             : `206이지만 수신 바이트 ${probe.bytes} (1바이트 기대)`;
  2338 |           } else if (probe.status === 200 && /^text\/html/i.test(probe.contentType)) {
  2339 |             status = 0;
  2340 |             note = `파일이 아닌 응답 (HTTP 200, Content-Type: ${probe.contentType})`;
  2341 |           } else {
  2342 |             status = probe.status;
  2343 |             note = probe.note;
  2344 |           }
  2345 |         }
  2346 |       } catch (e) {
  2347 |         status = 0;
  2348 |         note = (e as Error).message.split('\n')[0].slice(0, 60);
  2349 |       }
  2350 | 
  2351 |       if (status === 200 || status === 206) {
  2352 |         passCount++;
  2353 |         console.log(`[PASS][파일] ${status} ${name}${note ? ` (${note})` : ''}`);
  2354 |       } else {
  2355 |         // 설치 파일을 못 받는 것은 다운로드 기능 자체가 죽은 것 — WARN이 아니라 FAIL.
  2356 |         // (모바일 전용 제품은 위에서 이미 제외됐다)
  2357 |         failCount++;
  2358 |         const ts = kstNow();
  2359 |         const symptom = status === 0
  2360 |           ? `설치 파일 접근 불가${note ? ` (${note})` : ''}`
  2361 |           : `설치 파일 응답 이상 (HTTP ${status})${note ? ` · ${note}` : ''}`;
  2362 |         console.log(`[FAIL][파일] ${status} ${fileUrl} — ${symptom} @ ${ts}`);
  2363 |         await recordIssue({ step: 'STEP4-1·파일URL', type: '파일', lang: '-', url: fileUrl, status, responseTime: 0, symptom, timestamp: ts, retrySkipped: fileRetrySkipped });
> 2364 |         expect.soft(status === 200 || status === 206, `[파일] ${symptom} → ${fileUrl}`).toBe(true);
       |                                                                                       ^ Error: [파일] 설치 파일 응답 이상 (HTTP 403) → https://cdn.ezlab.im/tool/ezreader/ezReader_Setup_home.exe
  2365 |       }
  2366 |     }
  2367 |   });
  2368 | 
  2369 |   // ══════════════════════════════════════════════════════════════════
  2370 |   // STEP 4: 서비스별 다운로드 링크 직접 검증 (STEP 3에서 자동 수집)
  2371 |   // ══════════════════════════════════════════════════════════════════
  2372 |   stepMark('STEP 4');
  2373 |   await test.step('STEP 4 · 서비스별 다운로드 페이지 직접 검증', async () => {
  2374 |     const toolTargets = [...discoveredToolUrls].map(url => ({
  2375 |       name: url.split('/').pop() ?? url,
  2376 |       url,
  2377 |     }));
  2378 |     console.log(`[INFO] STEP 4 대상 서비스 페이지 ${toolTargets.length}개 자동 수집: ${toolTargets.map(t => t.name).join(', ')}`);
  2379 |     for (const target of toolTargets) {
  2380 |       // 도구 8개 × 4개 언어로 대상이 32개(2026-11 기준) — 사이트가 느린 날 전체 타임아웃(10분)을 넘겨
  2381 |       // 최종 리포트 저장이 날아가지 않도록, 안전 시점 이후엔 남은 항목을 스킵한다.
  2382 |       if (budgetHit('STEP4·다운로드')) {
  2383 |         step4Stats.skipped = toolTargets.length - step4Stats.verified;
  2384 |         console.log(`[SKIP][다운로드] 시간 예산 초과 — 이후 ${step4Stats.skipped}건 건너뜀 (리포트 저장 여유 확보)`);
  2385 |         break;
  2386 |       }
  2387 |       step4Stats.verified++;
  2388 |       await test.step(`[다운로드][${target.name}]`, async () => {
  2389 |         const tlang = target.url.match(/\/(ko|en|jp|tw)\//)?.[1] ?? 'ko'; // URL에서 언어 추출 (ko 고정 제거)
  2390 |         try {
  2391 |           visitedUrls.add(target.url); // 최종 집계에 포함
  2392 |           // 간헐 오리진 404/타임아웃 오탐 방지: 실패 시 짧은 백오프로 재확인 후 판정
  2393 |           const nav = await gotoWithRetry(target.url);
  2394 |           const responseTime = nav.responseTime;
  2395 |           const status = nav.status;
  2396 | 
  2397 |           // 재시도로 회복된 항목(간헐)은 페이지가 살아있으므로 즉시 WARN을 매기지 않는다.
  2398 |           // STEP 3(checkUrl)은 같은 상황을 PASS + 메모로 처리하는데 여기만 WARN이면 판정이 어긋나고,
  2399 |           // 무엇보다 대상이 30여 개라 건당 1%대 확률만으로도 런 3~4개 중 1개가 노란불이 된다.
  2400 |           // → 일단 모아두고, 한 런에 임계치 이상 몰릴 때만 아래 '간헐 회복 종합 판정'에서 WARN 승격.
  2401 |           if (status === 200 && nav.recovered) {
  2402 |             const ts = kstNow();
  2403 |             const detail = nav.failureLog.length ? ` · ${nav.failureLog.join(', ')}` : '';
  2404 |             console.log(`[INFO][다운로드][${target.name}] 간헐 실패 후 ${nav.attempts}회차 회복 (${responseTime}ms)${detail} ${target.url} @ ${ts}`);
  2405 |             intermittentRecoveries.push({ step: 'STEP4·다운로드', type: '다운로드', lang: tlang, url: target.url, status, responseTime, symptom: `간헐 실패 후 회복 (${nav.attempts}회 시도)${detail}`, timestamp: ts, severity: 'INFO' });
  2406 |           }
  2407 | 
  2408 |           // 모바일 전용 제품은 다운로드 버튼 검사 대상이 아니다.
  2409 |           // 페이지 생존(status) 검사는 그대로 두고, 버튼 검사만 건너뛴다.
  2410 |           const mobilePolicy = mobileOnly(target.url);
  2411 |           let hasDownloadLink = false;
  2412 |           if (status === 200) {
  2413 |             // 도구 페이지 본문이 렌더될 때까지 잠깐 기다린 뒤 점검 문구를 본다. 점검 페이지면 버튼 판정은 생략.
  2414 |             // 본문이 200자를 넘거나, 짧은 페이지(점검 안내 등)라도 길이가 1초간 그대로면 렌더가 끝난 것으로 본다 —
  2415 |             // 예전엔 200자 미만 페이지에서 8초를 매번 다 썼다.
  2416 |             await page.waitForFunction((min) => {
  2417 |               const n = document.body?.innerText.trim().length ?? 0;
  2418 |               if (n > min) return true;
  2419 |               const w = window as unknown as { __hcLen?: number; __hcAt?: number };
  2420 |               const now = Date.now();
  2421 |               if (w.__hcLen !== n) { w.__hcLen = n; w.__hcAt = now; return false; }
  2422 |               return n > 0 && now - (w.__hcAt ?? now) >= 1000;
  2423 |             }, 200, { timeout: 8000, polling: 200 }).catch(() => {});
  2424 |             if (await checkMaintenancePage('STEP4·다운로드', '다운로드', tlang, target.url, responseTime)) return;
  2425 |           }
  2426 |           if (status === 200) await collectVideoRefs(tlang, target.url);
  2427 |           if (status === 200 && !mobilePolicy) {
  2428 |             // 상단 메뉴(nav)에도 '다운로드' 버튼이 2개 있다(2026-11-24 실측, 전 도구 페이지 공통). 이걸 세면
  2429 |             // 본문 다운로드 CTA 가 사라져도 늘 통과한다 → header·nav·footer 안의 요소는 빼고 본문만 센다.
  2430 |             const outsideChrome = (els: Element[]) => els.filter(e => !e.closest('header, nav, footer')).length;
  2431 |             const dlLinks = await page.locator('a[href*=".exe"], a[href*=".apk"], a[href*=".zip"], a[href*="download"]')
  2432 |               .evaluateAll(outsideChrome);
  2433 |             // 다운로드 CTA가 언어별로 <button>/<a>가 아니라 btn-class <div> 등으로 렌더되는 경우가 있어
  2434 |             // (ko는 <button>, en/jp/tw는 다른 요소) 요소 종류를 넓히고 텍스트를 정규식으로 매칭 — 오탐 방지.
  2435 |             const dlButtons = await page.locator('button, a, [role="button"], [class*="btn" i], [class*="download" i]')
  2436 |               .filter({ hasText: /다운로드|download|ダウンロード|下載/i })
  2437 |               .evaluateAll(outsideChrome);
  2438 |             hasDownloadLink = dlLinks > 0 || dlButtons > 0;
  2439 |           }
  2440 | 
  2441 |           const preRelease = status !== 200 ? preReleaseOf(target.url, status) : undefined;
  2442 |           if (preRelease) {
  2443 |             // 출시 전 제품 — 도구 페이지가 아직 없는 것은 장애가 아니다(PRE_RELEASE_PRODUCTS). PASS 로도 올리지 않는다.
  2444 |             recordPolicySkip('STEP4·다운로드', preRelease.product, target.url, preRelease.reason);
  2445 |           } else if (status !== 200) {
  2446 |             failCount++;
  2447 |             const ts = kstNow();
  2448 |             const detail = nav.failureLog.length ? ` · ${nav.failureLog.join(', ')}` : '';
  2449 |             const symptom = status === 0
  2450 |               ? `응답 없음 (${nav.attempts}회 시도)${detail}`
  2451 |               : `HTTP ${status} 응답 (${nav.attempts}회 시도)${detail}`;
  2452 |             console.log(`[FAIL][다운로드][${target.name}] ${status} (${responseTime}ms, ${nav.attempts}회 시도) ${target.url} @ ${ts}`);
  2453 |             await recordIssue({ step: 'STEP4·다운로드', type: '다운로드', lang: tlang, url: target.url, status, responseTime, symptom, timestamp: ts, retrySkipped: nav.retrySkipped }, { visual: true, label: `실패_다운로드_${target.name}_${tlang}` });
  2454 |             expect.soft(status, `[다운로드][${target.name}] 페이지 응답 실패(${nav.attempts}회 시도) → ${target.url}`).toBe(200);
  2455 |           } else if (mobilePolicy) {
  2456 |             // PASS 로 올리지 않는다 — 검사한 적이 없으므로 SKIP 으로만 남긴다.
  2457 |             recordPolicySkip('STEP4·다운로드', mobilePolicy.product, target.url, mobilePolicy.reason);
  2458 |           } else if (!hasDownloadLink) {
  2459 |             warnCount++;
  2460 |             const ts = kstNow();
  2461 |             console.log(`[WARN][다운로드][${target.name}] 페이지 정상이나 다운로드 버튼 미감지 ${target.url}`);
  2462 |             await recordIssue({ step: 'STEP4·다운로드', type: '다운로드', lang: tlang, url: target.url, status, responseTime, symptom: '페이지는 정상이나 다운로드 버튼 미감지', timestamp: ts, severity: 'WARN' }, { visual: true, label: `경고_다운로드버튼미감지_${target.name}` });
  2463 |           } else {
  2464 |             passCount++;
```