const URL_BASE = "http://localhost:3000";

const api = {
  async buscarPensamentos() {
    try {
      const response = await axios.get(`${URL_BASE}/pensamentos`);
      return await response.data;
    } catch (error) {
      alert("erro ao buscar pensamentos");
      console.error(error);
      throw error;
    }
  },

  async salvarPensamento(pensamento) {
    try {
      const response = await axios.post(`${URL_BASE}/pensamentos`, pensamento);
      return await response.data;
    } catch (error) {
      alert("erro ao salvar pensamento");
      console.error(error);
      throw error;
    }
  },
  async buscarPensamentosPorId(id) {
    try {
      const response = await axios.get(`${URL_BASE}/pensamentos/${id}`);
      return await response.data;
    } catch {
      alert("erro ao buscar pensamento");
      throw error;
    }
  },

  async editarPensamento(pensamento) {
    try {
      const response = await axios.put(`${URL_BASE}/pensamentos/${pensamento.id}`, pensamento);
      return await response.data;
    } catch (error) {
      alert("erro ao editar pensamento");
      console.error(error);
      throw error;
    }
  },
  async excluirPensamento(id) {
    try {
      const response = await axios.delete(`http://localhost:3000/pensamentos/${id}`);
    } catch {
      alert("erro ao excluir pensamento");
      throw error;
    }
  },
};

export default api;
