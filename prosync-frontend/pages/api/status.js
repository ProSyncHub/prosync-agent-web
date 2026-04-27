import axios from 'axios';

export default async function handler(req, res) {
  try {
    const response = await axios.get('http://localhost:5000/api/status');
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching data from backend' });
  }
}