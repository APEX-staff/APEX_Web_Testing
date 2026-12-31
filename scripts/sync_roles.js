const SUPABASE_URL = 'https://ejyirnfxuezipogweybo.supabase.co';
const SUPABASE_KEY = 'sb_publishable_r1DKG_nf_nyivQgbe6D7YA_zow13__G';

const headers = {
  'Content-Type': 'application/json',
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
  Prefer: 'return=representation'
};

async function syncRoles() {
  console.log('🔄 Đang đồng bộ vai trò vào Apex_Testing_users...');

  const leaders = [
    'hoang.pham@apexscengineering.com',
    'son.lam@apexscengineering.com',
    'khanh.nguyen@apexscengineering.com',
    'cuong.pham@apexscengineering.com',
    'duc.pham@apexscengineering.com',
    'tien.tran@apexscengineering.com',
    'neil.ly@apexscengineering.com'
  ];

  for (const email of leaders) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/Apex_Testing_users?email=eq.${email}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ role: 'leader' })
    });
    if (res.ok) {
      console.log(`✅ Đã cập nhật ${email} ➔ Leader`);
    } else {
      console.error(`❌ Lỗi cập nhật ${email}:`, await res.text());
    }
  }

  // Cập nhật assistant nếu có
  const resAss = await fetch(`${SUPABASE_URL}/rest/v1/Apex_Testing_users?email=eq.assistant@apexscengineering.com`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({ role: 'assistant' })
  });
  if (resAss.ok) {
    console.log(`✅ Đã cập nhật assistant@apexscengineering.com ➔ Assistant`);
  }

  console.log('🎉 Hoàn tất đồng bộ database!');
}

syncRoles().catch(console.error);
