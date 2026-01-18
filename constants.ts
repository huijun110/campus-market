import { Item, Chat, User } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Sarah Jenkins',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmeqx-1AW2EUGbb1B7TQ7sZdfJp5C94Pzj1wXdyIjedT0nuKQzONMtMqU4DnE1ZmLEVzZgFxVXoYXrPcMCwDbEbn0ZY4oJUlsVtAaqsrTrEhRnA6LlXCS9BgKalpYJ96XyDGscw_4bHJeUm7_KgXv5Zyoi5_eTPuSctjrtqL7dnn8UfcsaFl-1vO8mOLmatLfk1gpuGjtygySVtvQJ4bVzNVzCBD2u29c6WhKKGNvyyjUNnkuzaoWyuJddy5ELPA_DXHhF8Yp3TAc',
  verified: true,
  department: 'North State University',
};

export const MOCK_ITEMS: Item[] = [
  {
    id: 'i1',
    title: '微积分入门指南',
    price: 25,
    description: '几乎全新，内部无划痕。上了两周课就退课了，所以基本是新的。',
    location: '图书馆',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuA9m7IqQyRYZBy2GaOl0YiZIcgudJgrfNzUICW8MbUqkqVg81aBTbT1IA0TdMIabgk6d9T9Heqi9l--0AhrNpDczIBXkyrWhT1Ah4EXyWrfsRLU7YhVz84nTVyyQUWvLrlV4LeKA2WHw4hvo9pssvMMtOAriZMcngsEMeACYnRq06tl47swK24dX9ed1m4M3tQoJXcjB71MteZNBq3cslJqbv7FAm9IbT3YNU2owTs5he7QJx_QXoV5iYxM7R0ta3ose32w7cztLkc'],
    seller: { id: 'u2', name: 'Jessica Chen', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx_KKtVshErQcg2NorkkXY03FC6RghzfB7S_g4Ic6jeEhCSIZbbggYpf_I5mRZ6ioyaWLNiv5Vr48L5u9bpyhgh3XO3QN0Xgo8M3mhkRSce2Vc0SkuYWDWYi9KBqvXnjrVbN3duU5R51JTM6ZoeK0YLYyWvV0PmcLjTsWi9sUfKy_BESk70a0VmxLk46_bgHhy1OKZ2-UVq8ukW9FoAQ5eYqpG21oC-W5llyodYrDyJA2pFfBSd21tPDL2giXl2j-VtLZLZr0yh6o', verified: true },
    tags: ['即将卖出'],
    status: 'selling',
    postedTime: '2小时前',
    category: 'Books',
    condition: '95新'
  },
  {
    id: 'i2',
    title: 'TI-84 Plus 计算器',
    price: 80,
    description: '功能完好，包含电池。',
    location: '理学中心',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAcshgFJZEpnla03_r3zzcRaBMEEllHssRHrjHDwdEH8QlNcplN8-Ibnngm0fE3O3GU8kpWR9fli66PaHoE5DwasZEfa3O6y3LtnT-029gDSRRGkvYCtO59w7xuEvHYpZA61zJygWeNovZum77N_PlPooRKqn8OlMlmHpmQkAwpbnOE0Yl6l7JDii_tVVZLdW3yejaPqNj3RMsHe3awIN_QsMhR6_fkmNt2f9EXFTl0Lf_P4spdz0aH0P6psh8LWfnkED2-Y_KtqE4'],
    seller: { id: 'u3', name: 'Campus Tech', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnLha_ITVutM4wHJXB9YHHvIyedEtrUWl3uSigEk3mB0RMooTJK2AUVppqKCeypsA2lspfe1nZ5ZmvRtqg3r2y9EkAooutTDSZRiWODYdlmUNxnBBg4dJN74n_ESO2QJK_TNVWdivkWYyZ3S88W8d19Xf7J6bXeOCTwCPbyp0ei1dtLqZ7B1iSlVOjcsAUSYMwb7h6PgdUrKcBqwQSB_dQCAY4ixPfsPUHEktLOX9wQeybnifYmX_NBAHK4VwohpfSqZxUW2n4mOA', verified: true },
    tags: ['趋势'],
    status: 'selling',
    postedTime: '1天前',
    category: 'Electronics',
    condition: '8成新'
  },
  {
    id: 'i3',
    title: '迷你小冰箱',
    price: 40,
    description: '九成新，仅用一学期',
    location: '西区宿舍',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCAvQF4zs6hCQax5jVozJZEWuNMviGl7SuyUQtasmhcX3NyJcCPp-XWIqUgcdOOm62QBVwpeazm-2cYHrv8hjnG2XhfwKYJfZACge4B8FzzrLoqZKjk4zTZ6sPsrM5zWzt5AJUuHWxRBohfGdvaclqV42QPHQQEnYewOMtoEh_s9FGxuGW1_Mgurw9ZcJHullxYmqLHb6XdCGYfZgQxHGypGqxK_Xv1ltD7w9iSRaPSzfAvZwsj-N3s54pCZ4J3ker9Or7IO1U2cyM'],
    seller: { id: 'u4', name: 'David Miller', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_MPoxmiwEm_i8j2FvNQon6IiYcPPR4GSIdJ_GLaV0BlZQtnBtlYUhhJ-U8gWIvPcilb_qyYP8QFd4ST4sEa2g_c9ofcoxMDZAp2Am1pwTwwY0TtgQUVfmhMTvDnVS9MoMHcc6nN9ymdulkjyfZ4E6VBoe0CVEl5B57HlASBcAipLmo5Nm4X_DPKwNMUFX87ISYV7eGWHPeRH6kgqbpyLujPikq2rJd2YxZECK5AKd5SDqBINcw3DjVWTFsCYHeQp2FqqjAIRv5ro', verified: false },
    tags: [],
    status: 'selling',
    postedTime: '30分钟前',
    category: 'Furniture',
    condition: '9成新'
  },
    {
    id: 'i4',
    title: '微积分 Early Transcendentals - 第8版',
    price: 120,
    description: '几乎全新，内部无划痕。上了两周课就退课了，所以基本是新的。封面有一点小划痕，但内页很新。毕业前想出掉！',
    location: '主图书馆',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCgdAHucA9-N7saXch04k1DmwuwWEZ6PZJL5k5d2lTchP1pgqy5zEH2nyJaN0W7GKq2VQkh_gb1RdPRz9q-MV2SRSoIqOuByp7DWvvFuPMrWwx5ceKCT3i5YMJGChzAFwlf14J1fktepAthQ88CnzQHdwio5Qgdi794VIAzE0fbw0H01K3juKAk_RHuKIrVygkWDZI5hgWpnH24TkqF95nJSoD_0_PWedKRDOPx8bfM4jzkaqjr6r3YP2G_IRta0TUJWD4_5UkYBOk'],
    seller: { id: 'u5', name: '张同学', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkgEknn4Iqpaymb4Xn0a1QpjF2wiVxmqYLV36UBOHh0Ciyleq3w13XdUhJlWuB5ToUhBpkztKCIpfeNCg1xSR4I5TKRETt5Zv1vdWWJPRsKndRWdyh_W_F3P3oYkkdHI-HKvkK77SRsbanYslqLVvGAgqTTENKSVcw7U_8F1acvmuphZsCvZSKrytx2Rl--INI4fbt_zoJ0_hhxMsJ9yPRR_AcLAKMgv7QpN56kPqB9tNldFP21tg-IVJL9rZU28Xut7Thz_6U95I', verified: true, rating: 5, reviewCount: 24, department: '计算机科学 • 大三' },
    tags: [],
    status: 'selling',
    postedTime: '2小时前',
    category: 'Books',
    condition: '几乎全新'
  }
];

export const MOCK_CHATS: Chat[] = [
  {
    id: 'c1',
    participants: [CURRENT_USER, MOCK_ITEMS[0].seller],
    lastMessage: {
      id: 'm1',
      text: '请问那本微积分书还在吗？',
      senderId: CURRENT_USER.id,
      timestamp: '2分钟前',
      isRead: true
    },
    item: MOCK_ITEMS[0],
    unreadCount: 0
  },
  {
    id: 'c2',
    participants: [CURRENT_USER, MOCK_ITEMS[2].seller],
    lastMessage: {
      id: 'm2',
      text: '太好了！我们可以约在图书馆见面。',
      senderId: MOCK_ITEMS[2].seller.id,
      timestamp: '1小时前',
      isRead: false
    },
    item: MOCK_ITEMS[2],
    unreadCount: 1
  }
];
