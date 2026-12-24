/* Every English string on the site. Same shape as ru.ts, same five rules:
   facts only in the card at the top, 3–4 sentences a paragraph, more headings
   than the competitors, active voice throughout. */

import type { Dict } from './ru.ts';

const en: Dict = {
  ui: {
      copyFail: 'Select it and copy',
    vt: {
      alt: 'The VirusTotal report for the TikTok Mod APK: 0 of 45 engines flagged the file',
      legend: [
        '<b>0 of 45</b> — that is how many engines flagged the file. None of them.',
        'VirusTotal’s verdict in words: <b>“No security vendors flagged this file as malicious.”</b>',
        'The SHA256 in the report is <b>the same</b> one printed in the download card at the top. Check it yourself: it proves the scan was run on our file.',
      ],
      note: (href: string) => `The shot comes from the <a href="${href}" rel="nofollow noopener" target="_blank">VirusTotal report</a> — click it to open the report and read all 45 engines.`,
    },
    changelog: {
      open: (n: number) => `Show everything this build changes — ${n} ${n === 1 ? 'item' : 'items'}`,
      hint: 'Tap to open the full list',
      note: 'Below is the build author’s own list of changes, in our words and grouped by topic. We checked the eight points above ourselves; we cannot check each of these fifty, so we say plainly whose list it is.',
    },
    brandA: 'TikTok',
    brandB: 'Mod',
    nav: { home: 'Home', update: 'Update', faq: 'FAQ', cloud: 'Cloud' },
    langSwitch: 'Site language',
    skip: 'Skip to content',

    copy: 'Copy',
    copied: 'Copied',

    vtLink: 'We scanned this file on VirusTotal',
    vtLine: 'Check the SHA256 of your download against the hash below.',

    spec: {
      version: 'Version',
      size: 'File size',
      updated: 'Updated',
      released: 'Released',
      android: 'Android',
      language: 'Language',
      price: 'Price',
      developer: 'Original developer',
      format: 'Format',
      vt: 'Scanned on VirusTotal',
      sha256: 'SHA256',
      currentVersion: 'Current version',
      updateMode: 'Update method',
      accountSettings: 'Account and settings',
      removeOld: 'Remove the old build',
    },
    specVal: {
      language: 'Multi-language',
      price: 'Free',
      format: 'APK',
      andUp: 'and up',
      overOld: 'Install over the old one',
      modKeeps: 'The mod keeps them',
      notNeeded: 'Not needed',
    },

    hero: {
      iconAlt: 'App icon',
      androidBadge: (min: string) => `Android ${min}+`,
      iosBadge: 'No iPhone build',
      iosTitle: 'Why there is no iPhone build',
      statVt: 'VirusTotal',
      statVtL: (d: string) => `scanned ${d}`,
      statSizeL: 'APK',
      statVerL: (d: string) => `from ${d}`,
      allVersions: 'All versions',
      cloudBuild: 'Cloud build',
    },

    chip: {
      version: 'Version',
      size: 'Size',
      android: 'Android',
      lang: 'Multi-language',
      free: 'Free',
      current: 'Current',
      dataKept: 'Your data stays',
      regionServer: 'Region from the server',
      answers: (n: number) => `${n} answers`,
    },

    btn: {
      download: (mb: number) => `Download APK — ${mb} MB`,
      downloadCloud: (mb: number) => `Download Cloud APK — ${mb} MB`,
      toHome: 'Download TikTok Mod',
      toHomeLatest: 'Download the latest TikTok Mod',
      toHomePlain: 'Download the regular TikTok Mod',
      toUpdate: 'How to update to a new version',
    },

    table: {
      caption: 'Every TikTok Mod version',
      version: 'Version',
      date: 'Date',
      size: 'Size',
      download: 'Download',
      now: 'current',
    },

    dateline: (d: string) => `Updated: ${d}`,

    footer: {
      updated: (d: string) => `File last updated: ${d}.`,
      disclaimer:
        'This site is not affiliated with TikTok Pte. Ltd. All TikTok rights belong to their owner.',
    },

    notFound: {
      title: 'Page not found — TikTok Mod',
      description:
        'This page does not exist. Head back to the home page and download the latest TikTok Mod.',
      h1: 'Page not found',
      p: 'This page does not exist — you may have followed an old link. The latest build sits on the home page. The table of every earlier version is there too.',
      btn: (v: string) => `Download TikTok Mod ${v}`,
    },

    features: [
      { icon: 'watermark', title: 'Saves without a watermark', text: 'The mod drops a clean file into your gallery.' },
      { icon: 'globe', title: 'Works without a VPN', text: 'The mod opens the feed and uploads directly.' },
      { icon: 'upload', title: 'Posting from any region', text: 'You publish clips the way any other country does.' },
      { icon: 'noads', title: 'No ads', text: 'The mod strips the ad inserts out of the feed.' },
      { icon: 'live', title: 'Live streams', text: 'You watch the broadcasts that stay closed in Russia.' },
      { icon: 'pin', title: 'Region switch', text: 'You pick the country inside the app settings.' },
      { icon: 'sliders', title: 'A cleaner feed', text: 'You turn off the tabs and suggestions you never use.' },
      { icon: 'flame', title: 'Streak keeper', text: 'The mod holds the day counter even when you skip a day.' },
    ],

    fig: {
      install: {
        label: 'The four installation steps',
        steps: [
          { t: 'Download the APK', d: 'Button at the top of the page' },
          { t: 'Allow the install', d: 'From this source' },
          { t: 'Install it', d: 'A few seconds' },
          { t: 'Sign in', d: 'Your follows come back' },
        ],
        cap: 'The whole path: download the APK → allow installs from this source → install → sign in. No root, and the official TikTok stays on your phone.',
      },
      vpn: {
        label: 'How a request travels from your phone to the TikTok servers',
        nodes: [
          { t: 'Your phone', d: 'You open the feed' },
          { t: 'The mod swaps the region', d: 'Inside the app, with no outside service' },
          { t: 'TikTok servers', d: 'The feed arrives the usual way' },
        ],
        cap: 'The mod sets the region itself, inside the app, so the request reaches the TikTok servers directly. That is why the feed opens without a VPN, and why you post clips the ordinary way.',
      },
      hash: {
        label: 'Three steps to check a file by its hash',
        steps: [
          { t: 'You downloaded the APK', d: 'The file sits in Downloads' },
          { t: 'You hash it', d: 'A file manager or one command' },
          { t: 'You compare', d: 'A match means the file is ours' },
        ],
        cap: 'A hash is a fingerprint of a file: change one byte and it changes. That is why we print the SHA256 on the page — you compare it with your own file and see whether you hold the APK we checked.',
      },
      update: {
        label: 'What happens when you install over the old build',
        nodes: [
          { t: 'The old build', d: 'Stays put, no need to delete it' },
          { t: 'The new APK on top', d: 'Android offers “Update”' },
          { t: 'Your data survives', d: 'Account, follows, drafts, streak' },
        ],
        cap: 'The developers sign every build with one key, so a new version installs over the old one and inherits its data. You only need to uninstall in a single case — when the phone complains about a signature mismatch.',
      },
      cloud: {
        label: 'How Cloud differs from the regular mod',
        nodes: [
          { t: 'Regular mod', d: 'You pick the region yourself, in the app settings' },
          { t: 'Cloud', d: 'The server sets the region, nothing to configure' },
        ],
        cap: 'The two builds carry the same features — only the source of the settings differs. That is also the one drawback of Cloud: it runs itself while the server answers, and behaves like the regular mod when it does not.',
      },
      chart: {
        title: 'Build size, MB',
        gap: (d: number) => `a new version every ${d} days on average`,
        cap: 'Each build weighs slightly more than the last: the developers add to the mod whatever TikTok added to the official app. The red column is the version this page serves right now.',
      },
    },

    shots: {
      label: 'App screenshots',
    },
  },

  pages: {
    home: {
      title: (v: string, _my: string) =>
        `TikTok Mod ${v} — Download the APK for Android Free`,
      description: (v: string) =>
        `TikTok Mod ${v} — download the APK for Android free. It saves videos without the watermark, runs the feed without ads and works without a VPN. We scan every build.`,
      h1: (v: string) => `Download TikTok Mod ${v}`,
      heroLead: (v: string, mb: number, min: string) => [
        `TikTok Mod is the same TikTok app, only <strong>without ads in the feed</strong> and <strong>without the watermark</strong> on anything you save. You change the region in the app’s own settings, so the feed, the live streams and posting all open <strong>with no VPN</strong>. Your streak survives a day you missed.`,
        `You download the latest ${v} right here: a ${mb} MB APK, free, for Android ${min} and up. We check every build on <strong>VirusTotal</strong> and print the SHA256 below — compare it with your own file. A new version lands here a few days after each TikTok release.`,
      ],

      what: {
        h2: 'What TikTok Mod is',
        p: 'TikTok Mod is a modified build of the official TikTok app for Android. The developers stripped the ads out of it and lifted the regional limits that block part of the audience. The mod saves videos without a watermark and opens the feed without a VPN. It keeps TikTok’s own interface, so you relearn nothing.',
      },
      whatsNew: {
        h2: (v: string) => `What is new in version ${v}`,
        p1: 'The developers rebuilt the mod on the current TikTok release and fixed watermark-free saving. They also pulled in the masks and effects from the latest update. We publish a fresh APK within a few days of every release.',
        p2: 'We never delete the older builds. Pick the one you need from the version table below and install it the same way. That spare helps when a fresh version behaves worse on your phone than the last one.',
      },
      features: {
        h2: 'What TikTok Mod adds',
        p: 'The mod adds eight things the official app does not give you. All eight work the moment you install it and need no setup. You switch any of them on or off in the app settings.',
      },
      same: {
        h2: 'What works the same in the mod',
        p: 'The mod is built on top of the official app, so the network itself does not change inside it. The feed, filming, follows and live streams work exactly as you are used to. The builders touch the ads, the saving and the limits — everything else stays put. Below are the four things people open TikTok for in the first place.',
      },
      diff: {
        h2: 'How the mod differs from regular TikTok',
        p: 'The developers built the mod on top of the official app, so you recognise the interface and your account at once. They changed the ads and the limits, nothing else. They leave the feed and the recommendations alone — the algorithm picks clips the way it did before.',
        heads: ['Official TikTok', 'TikTok Mod'] as [string, string],
        rows: [
          { label: 'Ads in the feed', values: ['Shows them', 'Strips them out'] as [string, string] },
          { label: 'Watermark on saved clips', values: ['Adds one', 'Leaves it off'] as [string, string] },
          { label: 'Regions with limits', values: ['Needs a VPN', 'Works directly'] as [string, string] },
          { label: 'Posting video', values: ['Restricts it', 'Allows it'] as [string, string] },
          { label: 'Region switch', values: ['Not offered', 'In the settings'] as [string, string] },
          { label: 'Install source', values: ['Google Play', 'APK from this site'] as [string, string], winner: 'neutral' as const },
        ],
      },
      shots: {
        h2: 'TikTok Mod screenshots',
        p: 'The screens below show what changes inside the app: a feed with no ad inserts, a save sheet with the watermark gone, and the region picker in the settings. The mod keeps TikTok’s own layout. It moves nothing else.',
      },
      install: {
        h2: 'How to install TikTok Mod on Android',
        p: 'Installation takes two minutes and needs no root. You keep the official TikTok — the mod lands beside it as a separate app. Before you start, let your phone install files from your browser or file manager.',
        steps: [
          { title: 'Download the APK.', text: 'Tap the button at the top of the page and wait for the download to finish.' },
          { title: 'Allow the install.', text: 'Open the file — Android asks permission to install from this source, so tap “Allow”.' },
          { title: 'Install the app.', text: 'Tap “Install” and wait a few seconds.' },
          { title: 'Sign in.', text: 'Open the mod and log in — it pulls your follows back.' },
        ],
        after: 'If the installer cannot find the file, open the Downloads folder in your file manager and launch the APK from there. Phones sometimes tuck browser downloads into a subfolder. When the phone refuses to open the file at all, download it again and check the SHA256.',
      },
      update: {
        h2: 'How to update the mod',
        p1: 'Download the fresh APK from this page and install it over the old one — you delete nothing. The mod keeps your account, your follows and your settings. The whole thing takes about a minute.',
        p2: (href: string) =>
          `We moved the error cases onto their own page. Open <a href="${href}">how to update TikTok Mod</a> if your phone refused the install. The same page explains how to roll back to an earlier build.`,
      },
      versions: {
        h2: 'Every TikTok Mod version',
        p: 'Right now this table holds one build — the one above. Every next version lands here and the previous one stays put: it bails you out when a fresh build behaves worse on your phone. We print a hash for each build.',
      },
      vpn: {
        h2: 'Does the mod work without a VPN',
        p: 'The mod opens the feed without a VPN — you launch the app and start scrolling. It swaps the region inside itself, so you need no third-party service. You post clips the same way: the video reaches the feed normally. If the mod shows no feed, restart it and check your connection.',
      },
      safe: {
        h2: 'Is TikTok Mod safe',
        p1: 'We run every APK through VirusTotal before we publish it and print the SHA256 hash in the card at the top of this page. Compare the hash of your download with ours — a match confirms you hold the build we checked. Android warns you about installing from an unknown source: it greets every APK outside Google Play that way.',
        p2: 'We leave the decision about your main account to you. The mod talks to the official TikTok servers, but the service rules forbid third-party clients, so the risk of a block stays. Plenty of people keep a separate account for the mod.',
      },
      faq: {
        h2: 'Frequently asked questions',
        after: (href: string) =>
          `We collected the rest of the answers on their own page. Open the <a href="${href}">questions and answers</a> if your case is not here. That page covers safety, emulators and install errors.`,
      },
    },

    update: {
      title: (v: string) => `How to Update TikTok Mod to ${v} — Step-by-Step Guide`,
      description: (v: string) =>
        `Update TikTok Mod to ${v}: install over the old build and keep your account and settings. We cover the signature error and rolling back a version.`,
      h1: 'How to update TikTok Mod',
      sections: [
        {
          h2: 'How to update to the latest version',
          p: 'A new build installs over the mod you already have, so you delete nothing. Download the fresh APK and open it — Android offers to update the app itself. The phone spends a few seconds on it.',
          steps: [
            { text: 'Download the APK from this page.' },
            { text: 'Open the file and tap “Update”.' },
            { text: 'Wait for the install to finish and launch the mod.' },
            { text: 'Check the version number in the app settings.' },
          ],
        },
        {
          h2: 'Do you need to delete the old version',
          p: 'You do not: the developers sign every build with one key, so the new one installs over the top. Uninstalling wipes the app data and makes you sign in again. Remove the mod in one case only — when the phone reports a signature mismatch.',
          fig: 'update' as const,
        },
        {
          h2: 'Does the mod keep your account and settings',
          p: 'Yes, the mod keeps your account, your follows, your drafts and its own settings. The phone does not log you out and does not reset the streak counter. You reopen the updated app exactly where you closed the old one.',
        },
        {
          h2: 'The phone refuses the update — what to do',
          p: 'Android usually rejects an update over a signature mismatch: that happens when you took the previous build from another site. Uninstall the old app, then install the APK again. If the installer says “File is corrupt”, download the APK once more and check its SHA256 against the hash in the card.',
        },
        {
          h2: 'How to find your current version',
          p: 'Open your phone Settings, go to Apps and find the mod in the list. The phone shows the version number at the bottom of the app page. Compare it with the version in the card on this page.',
        },
        {
          h2: 'How often updates arrive',
          p: 'TikTok ships an update roughly every two weeks, and the mod developers follow with a build of their own. We publish the new APK within a few days of the release. You will find the exact dates in the version table on the home page.',
        },
        {
          h2: 'How to roll back to an earlier version',
          p: 'If a fresh build let you down, take the previous one from the version table on the home page. Uninstall the current mod first, then install the older APK — otherwise Android refuses a downgrade. You sign in again, and your follows come back from the server.',
        },
        {
          h2: 'How not to miss a new build',
          pHtml: (home: string) =>
            `Bookmark this site: every fresh build goes up <a href="${home}">on the home page</a> within a few days of a TikTok release. The date the file last changed sits right beside it. One look tells you whether a new version has landed.`,
        },
      ],
    },

    faq: {
      title: 'TikTok Mod — Questions and Answers: Safety, APK, PC, iOS',
      description:
        'Answers to the common questions about TikTok Mod: is it safe, what an APK is, whether it runs on a PC or an iPhone, and whether TikTok can ban your account.',
      h1: 'TikTok Mod questions and answers',
      intro:
        'These are the questions readers ask most often: about the safety of the file, about APKs, about PCs and iPhones. We keep the answers short and honest. If your case is missing, the full question page covers more of them.',
      figAfter: 'Is the mod safe to install',
      cmpAfter: 'How the Lite build differs',
      liteHeads: ['Lite build', 'Regular mod'] as [string, string],
      liteRows: [
        { label: 'File size', values: ['Smaller', 'Larger'] as [string, string], winner: 'left' as const },
        { label: 'Data use', values: ['Saves it', 'Normal'] as [string, string], winner: 'left' as const },
        { label: 'Mod feature set', values: ['Partly disabled', 'Complete'] as [string, string] },
        { label: 'Low-end phones', values: ['Suits them', 'May lag'] as [string, string], winner: 'left' as const },
      ],
    },

    cloud: {
      title: 'TikTok Mod Cloud — How It Differs From the Mod',
      description:
        'TikTok Mod Cloud: how the Cloud build differs from the regular mod, who it suits and whether it is worth hunting for. The mod itself sits on the home page.',
      h1: 'TikTok Mod Cloud',
      noFile: 'We do not host the Cloud build: we have no file of it, and we will not re-upload someone else\u2019s. If we did, we could not print a hash or tell you what is inside. Below we explain how Cloud differs from the regular mod and who it actually suits. The mod itself, with its VirusTotal check, sits on the home page.',
      heroLead:
        ['Cloud <strong>takes the region from a server</strong>, so you touch nothing in the settings. Its features are <strong>the same as the regular mod</strong>: watermark-free saving, a feed with no ads, posting from any region. Only the source of the settings differs, and we break that down below. The <strong>TikTok Mod</strong> itself, with its hash and its VirusTotal check, sits on the home page.'],
      what: {
        h2: 'What the Cloud build is',
        p: 'Cloud is a separate build of the mod that takes part of its settings from a server. It picks up the region switch and clears the limits without your help. You install it exactly like the regular mod, from an APK file.',
      },
      diff: {
        h2: 'How Cloud differs from the regular mod',
        p: 'Both builds give you the same features, but they switch them on differently. In the regular mod you choose the region; in Cloud the server sets it. Take Cloud if you would rather not dig through settings.',
        heads: ['Regular mod', 'Cloud'] as [string, string],
        rows: [
          { label: 'Region switch', values: ['You choose it', 'The server sets it'] as [string, string] },
          { label: 'Setup after install', values: ['Needed', 'Not needed'] as [string, string] },
          { label: 'Works without a VPN', values: ['Yes', 'Yes'] as [string, string], winner: 'both' as const },
          { label: 'Depends on a server', values: ['No', 'Yes'] as [string, string], winner: 'left' as const },
        ],
      },
      need: {
        h2: 'Do you actually need Cloud',
        p: 'Cloud solves exactly one problem: it spares you from switching the region by hand. If you set the region once and forget it, the regular mod suits you better, because it leans on no server at all. Cloud earns its place when you change region often and digging through settings has worn thin.',
        rows: [
          { label: 'I set the region once', values: ['Regular mod', '—'] as [string, string] },
          { label: 'I change region constantly', values: ['—', 'Cloud'] as [string, string] },
          { label: 'I want a file I can check by hash', values: ['Regular mod', '—'] as [string, string] },
          { label: 'I am fine hunting for the file', values: ['—', 'Cloud'] as [string, string] },
        ],
      },
      why: {
        h2: 'Why we do not host Cloud',
        p: 'We have no file of this build, and we will not re-upload someone else’s, because then we could not tell you what is inside it. The whole point of this site is that the hash is printed on the page and matches the VirusTotal report. Posting a file we cannot vouch for would break the one thing that sets us apart.',
      },
      check: {
        h2: 'How to check a Cloud file you found',
        p: 'If you found Cloud somewhere else, check it before you install — it takes a minute. Open virustotal.com, upload the file and wait for the report. Watch two things: how many engines flagged it, and whether the size matches what the site promised.',
        steps: [
          { text: 'Open virustotal.com and drop the downloaded APK on it.' },
          { text: 'Wait for the report and read the score at the top left.' },
          { text: 'Zero flags means the file is clean; two or three are usually false alarms from small engines.' },
          { text: 'Five flags or more: delete it and find another source.' },
        ],
      },
      both: {
        h2: 'Can you keep both builds at once',
        p: 'Yes, Cloud and the regular mod live on the phone as separate apps. They do not clash and they keep their settings apart. Hold both and use whichever runs more steadily for you.',
      },
      safe: {
        h2: 'Is the Cloud build safe',
        p: 'We do not host the Cloud build, so we hold no hash for it — whatever file you find, you check that one yourself. For the regular mod we publish the SHA256 on the home page, and you compare it before you install. Keep one thing in mind: Cloud takes part of its settings from the developer’s server, so the automatic region switch stops working if that server goes away.',
      },
      offline: {
        h2: 'What to do when Cloud cannot reach the server',
        p: 'Without the server Cloud behaves like the regular mod. Restart the app and check your connection — that usually settles it. If Cloud still has not set a region, choose one by hand in the settings.',
      },
      faq: { h2: 'Questions about the Cloud build' },
    },
  },

  faq: {
    home: [
      { q: 'Do you have to pay for the mod?', a: 'No, we give the mod away. The developers built in no paid features and no subscriptions. If a site asks for money or an SMS before a download, close it.' },
      { q: 'Does it delete the official TikTok?', a: 'No, the mod installs as a separate app. You keep both versions on one phone and switch between them. Their icons differ, so you will not mix them up.' },
      { q: 'Is there a version for iPhone?', a: 'No, the developers build the mod for Android only. You cannot install it on iOS. Sites that promise an iPhone build hand you either an empty profile or a subscription.' },
      { q: 'What do you do when the mod crashes?', a: 'Download the APK again and install it over the top. If the mod keeps crashing, take the previous version from the table above. When it loads no feed, restart it and check your internet.' },
      { q: 'How does this differ from other APK sites?', a: 'You get the same file; only the site around it changes. We publish a build within a few days of a TikTok release and print the SHA256 right on the page. Check the hash on any site you download an APK from.' },
    ],
    page: [
      { q: 'What TikTok Mod is', a: 'TikTok Mod is the official TikTok app with changes the developers made to it. They cut the ads, removed the watermark and lifted the regional limits. You install the mod from an APK file rather than from Google Play.' },
      { q: 'Is the mod safe to install', a: 'We run every file through VirusTotal and publish the SHA256 hash on the download page. Compare the hash — a match means you downloaded the exact file we checked. When you take the mod from another site, check the file yourself: anyone can swap an APK.' },
      { q: 'Is it a virus', a: 'The mod is not a virus, and we publish the scan results openly. Your antivirus will still flag any APK from outside Google Play as suspicious: it reacts to the changed signature, not to malicious code. Whether you trust that warning is your call, and the VirusTotal result is what to judge it by.' },
      { q: 'Can TikTok ban the account', a: 'The TikTok rules forbid third-party clients, so the risk of a block exists. We have seen no wave of bans over the mod, but nobody can promise you anything. If the account matters to you, make a separate profile for the mod.' },
      { q: 'Do you have to pay for the mod', a: 'No, we give the mod away. The developers built in no subscriptions, no in-app purchases and no paid features. If a site asks for payment or an SMS before a download, close it.' },
      { q: 'What an APK is and how to open one', a: 'An APK is an installer file for Android, the equivalent of an EXE on a computer. Download it, open it in your file manager and allow installs from that source. The phone handles the rest.' },
      { q: 'Will the mod run on a computer', a: 'Not directly — the developers build it for Android. On Windows people run it through an emulator: BlueStacks, LDPlayer or NoxPlayer. Install the emulator, drag the APK into it, and the app opens the feed in a window.' },
      { q: 'Is there a version for iPhone', a: 'No. iOS does not allow apps installed from files, so no iPhone build of the mod exists. Sites that promise one hand you either a dummy profile or a subscription.' },
      { q: 'How the Lite build differs', a: 'Lite is a stripped build for weaker phones: it takes less space and saves data. The developers switched off part of the mod features in it. Choose Lite when your phone runs short of storage.' },
      { q: 'How this differs from other mod sites', a: 'You get the same file — only the sites that host it differ. We refresh the build within a few days of a TikTok release and print the file hash so you can verify it. Check the hash on whichever site you download an APK from.' },
      { q: 'The mod does not work or keeps crashing', a: 'Reinstall it first: download the APK again and install it over the top. If the mod keeps crashing, take the previous version from the table on the home page. When it loads no feed, restart it and check your internet.' },
    ],
    cloud: [
      { q: 'Do you need Cloud if the regular mod works?', a: 'No, Cloud solves the same problem a different way. Installing it over a working mod buys you nothing. Move to it only if you find yourself setting the region again every time.' },
      { q: 'Is the account different in Cloud?', a: 'No, you sign in to the same TikTok profile. Your follows, drafts and streak come with the account. The two apps keep their settings apart, though.' },
      { q: 'How often does a new Cloud build arrive?', a: 'The developers ship Cloud right after the main build, usually the same day. We do not publish it, so a fresh file has to come from wherever you found the last one. The regular mod we do update, on the home page, within a few days of each TikTok release.' },
    ],
  },
};

export default en;
