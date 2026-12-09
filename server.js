// GET: Listar todos os manuscritos com suporte a filtro de status
app.get('/api/admin/manuscripts', async (req, res) => {
    try {
        const { status } = req.query;
        let query = supabase
            .from('manuscripts')
            .select('*')
            .order('created_at', { ascending: false });

        if (status && status !== 'todos') {
            query = query.eq('status', status);
        }

        const { data, error } = await query;
        if (error) throw error;

        return res.json(data);
    } catch (err) {
        console.error('Erro ao buscar manuscritos:', err);
        return res.status(500).json({ error: 'Erro ao carregar manuscritos.' });
    }
});

// PATCH: Atualizar status do manuscrito ('em_analise', 'aprovado', 'rejeitado')
app.patch('/api/admin/manuscripts/:id/status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!['em_analise', 'aprovado', 'rejeitado'].includes(status)) {
        return res.status(400).json({ error: 'Status inválido.' });
    }

    try {
        const { data, error } = await supabase
            .from('manuscripts')
            .update({ status })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;

        return res.json({ message: 'Status do manuscrito atualizado!', manuscript: data });
    } catch (err) {
        console.error('Erro ao atualizar manuscrito:', err);
        return res.status(500).json({ error: 'Erro ao atualizar manuscrito.' });
    }
});

// GET: Listar todos os pedidos com os respectivos itens
app.get('/api/admin/orders', async (req, res) => {
    try {
        const { status } = req.query;
        let query = supabase
            .from('orders')
            .select('*, order_items(*)')
            .order('created_at', { ascending: false });

        if (status && status !== 'todos') {
            query = query.eq('status', status);
        }

        const { data, error } = await query;
        if (error) throw error;

        return res.json(data);
    } catch (err) {
        console.error('Erro ao buscar pedidos:', err);
        return res.status(500).json({ error: 'Erro ao carregar pedidos.' });
    }
});

// PATCH: Atualizar status do pedido ('pendente', 'pago', 'enviado', 'cancelado')
app.patch('/api/admin/orders/:id/status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pendente', 'pago', 'enviado', 'cancelado'].includes(status)) {
        return res.status(400).json({ error: 'Status inválido.' });
    }

    try {
        const { data, error } = await supabase
            .from('orders')
            .update({ status })
            .eq('id', id)
            .select()
            .single();

        if (error) throw error;

        return res.json({ message: 'Status do pedido atualizado!', order: data });
    } catch (err) {
        console.error('Erro ao atualizar pedido:', err);
        return res.status(500).json({ error: 'Erro ao atualizar pedido.' });
    }
});