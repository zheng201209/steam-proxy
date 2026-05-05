export default async function handler(req, res) {
  const { keyword } = req.query;
  
  if (!keyword) {
    return res.status(200).json({ success: false, message: '缺少关键词', list: [] });
  }
  
  try {
    const url = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(keyword)}&l=schinese&cc=CN&page=1`;
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    });
    
    const data = await response.json();
    
    const items = (data.items || []).map(item => ({
      id: item.id,
      name: item.name,
      type: item.type || 'game',
      discount: item.discount || 0,
      original_price: item.original_price || 0,
      final_price: item.final_price || 0,
      tiny_image: item.tiny_image || item.header_image || '',
    }));
    
    return res.status(200).json({
      success: true,
      list: items,
      total: data.total || items.length,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message,
      list: [],
    });
  }
}
