import React from 'react';
import { Question } from './types';
import { Sword, Shield, Activity, Zap, Feather, Hammer, Coins, User, Award, HelpCircle, Scale, PenTool, Smile, Meh, Frown, Target, crosshair, HeartPulse, Sparkles } from 'lucide-react';

export const QUESTIONS: Question[] = [
  {
    id: 'playStyle',
    text: '你的打球風格是？',
    subText: '這決定了球拍的核心特性喔！',
    options: [
      { 
        label: '暴力進攻型', 
        value: 'Offensive (Smash based)', 
        icon: <Sword className="w-6 h-6" />,
        description: '喜歡後場殺球，追求一擊必殺的快感！'
      },
      { 
        label: '防守控球型', 
        value: 'Defensive (Control based)', 
        icon: <Shield className="w-6 h-6" />,
        description: '擅長接殺球、調動對手，以柔克剛。'
      },
      { 
        label: '全能均衡型', 
        value: 'All-round', 
        icon: <Activity className="w-6 h-6" />,
        description: '攻守兼備，適應各種球路。'
      },
      { 
        label: '速度平抽型', 
        value: 'Speed (Fast drive)', 
        icon: <Zap className="w-6 h-6" />,
        description: '喜歡雙打前場抓球，追求極致揮速。'
      }
    ]
  },
  {
    id: 'level',
    text: '你的羽球程度？',
    subText: '選擇適合自己的球拍才不會受傷喔！',
    options: [
      { 
        label: '新手入門', 
        value: 'Beginner', 
        icon: <User className="w-6 h-6" />,
        description: '剛開始接觸，還在練習發力。'
      },
      { 
        label: '業餘進階', 
        value: 'Intermediate', 
        icon: <Activity className="w-6 h-6" />,
        description: '已經懂基本球路，能穩定來回。'
      },
      { 
        label: '高手大神', 
        value: 'Advanced', 
        icon: <Sword className="w-6 h-6" />,
        description: '動作標準，發力集中，追求極限手感。'
      }
    ]
  },
  {
    id: 'weight',
    text: '喜歡的球拍重量？',
    subText: 'U 數越小越重，數字越大越輕。',
    options: [
      { 
        label: '5U (極輕 75-79g)', 
        value: '5U (Super Light)', 
        icon: <Feather className="w-6 h-6" />,
        description: '極致輕盈，揮速最快，適合網前與防守。'
      },
      { 
        label: '4U 或 5U (適中偏輕)', 
        value: '4U or 5U', 
        icon: <Zap className="w-6 h-6" />,
        description: '不確定？選這區間保留靈活性與速度。'
      },
      { 
        label: '4U (標準 80-84g)', 
        value: '4U (Standard)', 
        icon: <Activity className="w-6 h-6" />,
        description: '最主流規格，兼顧進攻威力與防守速度。'
      },
      { 
        label: '3U 或 4U (偏重或適中)', 
        value: '3U or 4U', 
        icon: <Scale className="w-6 h-6" />,
        description: '想練殺球但怕太重？這區間進可攻退可守。'
      },
      { 
        label: '3U (偏重 85-89g)', 
        value: '3U (Heavy)', 
        icon: <Hammer className="w-6 h-6" />,
        description: '殺球威力大，球質重，適合進攻型且肌力足夠者。'
      }
    ]
  },
  {
    id: 'stiffness',
    text: '中管軟硬度偏好？',
    subText: '中管越硬，力量傳導越直接，但越難駕馭。',
    options: [
      { label: '偏軟 (彈性好)', value: 'Flexible', description: '好借力，適合新手或力量較小者。' },
      { label: '適中 (好上手)', value: 'Medium', description: '適應性廣，不易失誤。' },
      { label: '偏硬 (精準)', value: 'Stiff', description: '控球精準，回球指向性好。' },
      { label: '極硬 (暴力)', value: 'Extra Stiff', description: '力量傳遞無損耗，高手專用。' }
    ]
  },
  {
    id: 'brand',
    text: '有特別喜歡的品牌嗎？',
    subText: '我們會優先搜尋你喜歡的牌子！',
    options: [
      { label: 'Yonex (YY)', value: 'Yonex', icon: <Award className="w-6 h-6" />, description: '羽球界龍頭，手感細膩。' },
      { label: 'Victor (勝利)', value: 'Victor', icon: <Award className="w-6 h-6" />, description: '台灣之光，科技創新。' },
      { label: 'Li-Ning (李寧)', value: 'Li-Ning', icon: <Award className="w-6 h-6" />, description: '設計前衛，塗裝亮眼。' },
      { label: 'Mizuno (美津濃)', value: 'Mizuno', icon: <Award className="w-6 h-6" />, description: '日系精工，抗扭性佳。' },
      { 
        label: '自行輸入品牌', 
        value: 'custom', 
        icon: <PenTool className="w-6 h-6" />, 
        description: '例如：Gosen, Redson, Fleet...',
        isCustom: true
      },
      { label: '不限 / 混搭推薦', value: 'No Preference', icon: <HelpCircle className="w-6 h-6" />, description: '都看看！只要好打都行。' }
    ]
  },
  {
    id: 'budget',
    text: '你的預算大約是？',
    subText: '台幣 (TWD)',
    options: [
      { label: '輕鬆入手 (2000以下)', value: 'Budget (< 2000 TWD)', icon: <Coins className="w-6 h-6" /> },
      { label: 'CP值首選 (2000-4000)', value: 'Mid-range (2000-4000 TWD)', icon: <Coins className="w-6 h-6" /> },
      { label: '頂級旗艦 (4000以上)', value: 'High-end (> 4000 TWD)', icon: <Coins className="w-6 h-6" /> }
    ]
  }
];

export const STRING_QUESTIONS: Question[] = [
  {
    id: 'gender',
    text: '請問您的性別與力量？',
    subText: '這有助於評估適合的磅數與硬度，避免受傷。',
    options: [
      { label: '男生 - 力量大', value: 'Male (Strong)', icon: <User className="w-6 h-6" />, description: '喜歡大力殺球，肌力充足。' },
      { label: '男生 - 一般/技巧型', value: 'Male (Average)', icon: <User className="w-6 h-6" />, description: '以技巧或休閒為主。' },
      { label: '女生 - 力量大', value: 'Female (Strong)', icon: <User className="w-6 h-6" />, description: '殺球有力，常常混雙後場。' },
      { label: '女生 - 一般/技巧型', value: 'Female (Average)', icon: <User className="w-6 h-6" />, description: '網前、切球為主，需要好借力。' }
    ]
  },
  {
    id: 'age',
    text: '您的年齡層？',
    subText: '隨著年齡增長，保護手腕與關節更為重要。',
    options: [
      { label: '青少年 (18歲以下)', value: 'Junior', icon: <Smile className="w-6 h-6" />, description: '發育中，需要適中保護。' },
      { label: '青壯年 (19-45歲)', value: 'Adult', icon: <Activity className="w-6 h-6" />, description: '身體素質巔峰，可嘗試多種風格。' },
      { label: '資深球友 (46歲以上)', value: 'Senior', icon: <HeartPulse className="w-6 h-6" />, description: '首重舒適與吸震，避免運動傷害。' }
    ]
  },
  {
    id: 'level',
    text: '目前的羽球程度？',
    subText: '不同程度對於擊球甜區和磅數的駕馭能力不同。',
    options: [
      { label: '新手入門', value: 'Beginner', description: '剛開始接觸，還在練習發力，常打到框。' },
      { label: '業餘中階', value: 'Intermediate', description: '能穩定來回，懂基本球路，開始追求手感。' },
      { label: '業餘高階', value: 'Advanced', description: '發力集中，追求精準落點與暴力殺球。' }
    ]
  },
  {
    id: 'playStyle',
    text: '您的主要打法？',
    subText: '選擇能放大你優勢的線種。',
    options: [
      { label: '暴力進攻 (殺球)', value: 'Smash/Power', icon: <Sword className="w-6 h-6" />, description: '喜歡硬線，追求擊球音爆與球速。' },
      { label: '控制/拉吊', value: 'Control/Slice', icon: <Target className="w-6 h-6" />, description: '喜歡咬球感好，搓球、切球精準。' },
      { label: '速度/平抽', value: 'Speed/Drive', icon: <Zap className="w-6 h-6" />, description: '喜歡高彈性，出球回彈快。' },
      { label: '全面/防守', value: 'All-round', icon: <Shield className="w-6 h-6" />, description: '攻守均衡，穩定第一。' }
    ]
  },
  {
    id: 'preference',
    text: '對球線最在意的特點？',
    subText: '魚與熊掌不可兼得，選一個最重要的！',
    options: [
      { label: '耐用度 (不易斷)', value: 'Durability', icon: <Hammer className="w-6 h-6" />, description: '不想常跑穿線店，省錢第一。' },
      { label: '高彈性 (好借力)', value: 'Repulsion', icon: <Sparkles className="w-6 h-6" />, description: '輕鬆打就能飛很遠。' },
      { label: '擊球音 (響亮)', value: 'Hitting Sound', icon: <Feather className="w-6 h-6" />, description: '喜歡啪啪響的清脆金屬音。' },
      { label: '控球手感 (硬)', value: 'Hard Feeling', icon: <Scale className="w-6 h-6" />, description: '喜歡硬朗、回饋直接的手感。' }
    ]
  }
];

export const EXPLANATIONS: Record<string, { title: string; content: string }> = {
  weight: {
    title: "球拍重量 (Weight / U)",
    content: "重量以 'U' 為單位。數字越大越輕。\n\n• 3U (85-89g): 重量感明顯，殺球慣性大、威力強，但防守反應較慢，適合力量大的進攻型選手。\n• 4U (80-84g): 主流規格，取得速度與攻擊力的平衡，適合絕大多數球友。\n• 5U (75-79g): 極致輕盈，揮拍速度極快，適合網前抓球、防守或力量較小的球友。"
  },
  balance: {
    title: "平衡點 (Balance Point)",
    content: "指球拍重心的位置。\n\n• 頭重 (Head Heavy): 重心靠近拍頭，殺球下壓感好，借力容易，適合進攻。\n• 頭輕 (Head Light): 重心靠近握把，揮拍靈活，平抽擋防守快，適合控制或雙打前場。\n• 平衡 (Even): 重心適中，攻守兼備，適應性最強。"
  },
  stiffness: {
    title: "中管硬度 (Stiffness)",
    content: "指中桿彎曲的難易度。\n\n• 軟/彈 (Flexible): 揮拍時中桿彎曲幅度大，好借力，適合發力尚未成熟的球友，這可以讓你的高遠球更輕鬆。\n• 硬 (Stiff): 中桿形變小，力量傳遞直接，落點精準，但需要較好的瞬間發力技巧，否則容易震手或打不出力量。"
  }
};