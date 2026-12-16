(function () {
    const supabaseUrl = "https://neffdmvklucbnhrgplzh.supabase.co";
    const publishableKey = "sb_publishable_t7z4psEmyUHorXEqI1dmtg_EtPstbyy";

    window.EventosPagos = {
        async crearPreferencia({ monto, concepto, tipoPago, clienteNombre, clienteTelefono, successUrl }) {
            const amount = Number(monto);
            if (!Number.isFinite(amount) || amount <= 0) {
                throw new Error("El monto del pago no es válido.");
            }

            const response = await fetch(`${supabaseUrl}/functions/v1/crear-preferencia-mp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    apikey: publishableKey
                },
                body: JSON.stringify({
                    monto: Math.round(amount * 100) / 100,
                    concepto: concepto || "Catering",
                    tipo_pago: tipoPago || "sena_50",
                    cliente_nombre: clienteNombre || "Cliente",
                    cliente_telefono: clienteTelefono || "",
                    reserva_id: `RES-${Date.now()}`,
                    success_url: successUrl
                })
            });

            let data;
            try {
                data = await response.json();
            } catch {
                throw new Error("El servicio de pagos devolvió una respuesta inválida.");
            }

            if (!response.ok) {
                throw new Error(data.detail || data.message || "No se pudo generar el pago.");
            }
            if (!data.init_point) {
                throw new Error("La respuesta de pagos no contiene un enlace de checkout.");
            }

            return data.init_point;
        }
    };
})();
