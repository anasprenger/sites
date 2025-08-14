document.addEventListener('DOMContentLoaded', async () => {
    const form = document.getElementById('product-register-form');
    const categoriaSelect = document.getElementById('categoria');
    const subcategoriaSelect = document.getElementById('subcategoria');
    const API_URL_BASE = 'http://localhost:3001/api';

    // Função para carregar as categorias do back-end
    async function loadCategories() {
        try {
            const response = await fetch(`${API_URL_BASE}/categories`);
            if (!response.ok) {
                throw new Error(`Erro na API: ${response.status}`);
            }
            const categories = await response.json();
            categoriaSelect.innerHTML = '<option value="">Selecione a Categoria</option>';
            categories.forEach(cat => {
                const option = document.createElement('option');
                option.value = cat.id;
                option.textContent = cat.nome;
                categoriaSelect.appendChild(option);
            });
        } catch (error) {
            console.error('Erro ao buscar categorias:', error);
            alert('Erro ao carregar categorias do servidor. Verifique a conexão e o terminal.');
        }
    }

    // Função para carregar as subcategorias do back-end
    async function loadSubcategories(categoryId) {
        subcategoriaSelect.innerHTML = '<option value="">Selecione a Subcategoria</option>';
        if (!categoryId) return;
        
        try {
            const response = await fetch(`${API_URL_BASE}/subcategories?categoryId=${categoryId}`);
            if (!response.ok) {
                throw new Error(`Erro na API: ${response.status}`);
            }
            const subcategories = await response.json();
            subcategories.forEach(sub => {
                const option = document.createElement('option');
                option.value = sub.id;
                option.textContent = sub.nome;
                subcategoriaSelect.appendChild(option);
            });
        } catch (error) {
            console.error('Erro ao buscar subcategorias:', error);
            alert('Erro ao carregar subcategorias do servidor. Verifique a conexão e o terminal.');
        }
    }

    // Evento para atualizar as subcategorias quando a categoria muda
    categoriaSelect.addEventListener('change', (e) => {
        loadSubcategories(e.target.value);
    });

    // Evento de envio do formulário
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('nome', document.getElementById('nome').value);
        formData.append('preco', parseFloat(document.getElementById('preco').value));
        formData.append('descricao', document.getElementById('descricao').value);
        formData.append('id_subcategoria', parseInt(document.getElementById('subcategoria').value));
        formData.append('imagem', document.getElementById('imagem').files[0]);

        try {
            const response = await fetch(`${API_URL_BASE}/products`, {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                alert('Produto cadastrado com sucesso!');
                form.reset();
                loadSubcategories(null);
                loadCategories();
            } else {
                const errorData = await response.json();
                alert(`Erro ao cadastrar: ${errorData.error}`);
            }
        } catch (error) {
            console.error('Erro de conexão:', error);
            alert('Erro ao se conectar com o servidor. Verifique se o servidor está rodando na porta 3001.');
        }
    });

    // Carrega as categorias ao carregar a página
    loadCategories();
});