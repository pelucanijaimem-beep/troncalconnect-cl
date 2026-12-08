CREATE OR REPLACE FUNCTION public.cargas_tablero_publico()
RETURNS TABLE (
  id uuid, titulo text, origen text, destino text, tipo_camion text, precio numeric,
  estado text, empresa text, empresa_verificada boolean, pais text, km numeric,
  valor_km numeric, toneladas numeric, fecha date, hora_retiro text, fecha_entrega date,
  solo_verificados boolean, dias_pago text, tipo_publicador text, tipo_carga text,
  created_at timestamptz
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT c.id, c.titulo, c.origen, c.destino, c.tipo_camion, c.precio,
         c.estado::text, c.empresa, c.empresa_verificada, c.pais, c.km,
         c.valor_km, c.toneladas, c.fecha, c.hora_retiro, c.fecha_entrega,
         c.solo_verificados, c.dias_pago, c.tipo_publicador, c.tipo_carga,
         c.created_at
  FROM public.cargas c
  WHERE c.visibilidad = 'publica'
  ORDER BY c.created_at DESC
  LIMIT 500
$$;

REVOKE ALL ON FUNCTION public.cargas_tablero_publico() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.cargas_tablero_publico() TO anon, authenticated, service_role;