// Example API integration
const fetchSales = async () => {
  try {
    const response = await fetch(`${API_BASE}/sales`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    const data = await response.json();
    setSales(data);
  } catch (error) {
    console.error('Error fetching sales:', error);
  }
};