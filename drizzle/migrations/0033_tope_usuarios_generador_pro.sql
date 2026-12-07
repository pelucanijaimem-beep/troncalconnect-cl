CREATE OR REPLACE FUNCTION public.gestionar_membresia(p_accion text, p_valor text DEFAULT ''::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE o public.organizaciones%ROWTYPE; p public.perfiles%ROWTYPE; destino public.perfiles%ROWTYPE; n integer;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Inicia sesión para continuar'; END IF;
 SELECT * INTO p FROM public.perfiles WHERE id=auth.uid() FOR UPDATE;
 IF NOT FOUND OR p.bloqueado THEN RAISE EXCEPTION 'Cuenta no disponible'; END IF;
 SELECT * INTO o FROM public.organizaciones WHERE propietario_id=auth.uid() FOR UPDATE;
 IF p_accion='crear' THEN
  IF FOUND THEN RETURN public.mi_membresia(); END IF;
  IF EXISTS(SELECT 1 FROM public.organizacion_miembros WHERE user_id=auth.uid()) THEN RAISE EXCEPTION 'Ya perteneces a una organización'; END IF;
  INSERT INTO public.organizaciones(propietario_id,nombre,segmento,plan) VALUES(p.id,p.nombre,CASE WHEN p.rol='camionero' THEN 'transportista' ELSE 'dador' END,CASE WHEN p.rol='camionero' THEN 'camionero_solitario' ELSE 'empresa_pyme' END) RETURNING * INTO o;
  INSERT INTO public.organizacion_miembros(organizacion_id,user_id) VALUES(o.id,p.id);
 ELSE
  IF o.id IS NULL THEN RAISE EXCEPTION 'Solo el propietario puede gestionar la membresía'; END IF;
  IF o.suscripcion_id IS NOT NULL THEN RAISE EXCEPTION 'Coordina el cambio de tu suscripción antes de modificar unidades'; END IF;
  IF p_accion='camion' THEN
   IF o.segmento<>'transportista' THEN RAISE EXCEPTION 'Solo transportistas pueden registrar camiones'; END IF;
   p_valor:=upper(regexp_replace(p_valor,'[[:space:]-]','','g'));
   IF p_valor !~ '^([A-Z]{2}[0-9]{4}|[B-DF-HJ-LP-RT-VW-Z]{4}[0-9]{2})$' THEN RAISE EXCEPTION 'Ingresa una patente chilena válida'; END IF;
   INSERT INTO public.organizacion_camiones(organizacion_id,patente) VALUES(o.id,p_valor);
  ELSIF p_accion='quitar_camion' THEN
   DELETE FROM public.organizacion_camiones WHERE organizacion_id=o.id AND id=p_valor::uuid;
  ELSIF p_accion='plan' THEN
   IF o.segmento<>'dador' OR p_valor NOT IN ('empresa_pyme','corporativo_premium') THEN RAISE EXCEPTION 'Plan no disponible para tu tipo de cuenta'; END IF;
   IF p_valor='empresa_pyme' AND (SELECT count(*) FROM public.organizacion_miembros WHERE organizacion_id=o.id AND activo)>1 THEN RAISE EXCEPTION 'Empresa Pyme incluye solo un usuario'; END IF;
   UPDATE public.organizaciones SET plan=p_valor WHERE id=o.id;
  ELSIF p_accion='usuario' THEN
   IF o.segmento<>'dador' OR o.plan<>'corporativo_premium' THEN RAISE EXCEPTION 'Solo Corporativo Premium permite agregar licencias'; END IF;
   SELECT * INTO destino FROM public.perfiles WHERE lower(email)=lower(btrim(p_valor));
   IF NOT FOUND OR destino.bloqueado OR destino.rol<>'empresa' THEN RAISE EXCEPTION 'No hay una cuenta de dador disponible con ese correo'; END IF;
   IF EXISTS(SELECT 1 FROM public.organizacion_miembros WHERE user_id=destino.id AND organizacion_id<>o.id) THEN RAISE EXCEPTION 'La cuenta ya pertenece a otra organización'; END IF;
   IF o.plan_uf='generador_pro' AND NOT EXISTS(SELECT 1 FROM public.organizacion_miembros WHERE organizacion_id=o.id AND user_id=destino.id AND activo) AND (SELECT count(*) FROM public.organizacion_miembros WHERE organizacion_id=o.id AND activo)>=5 THEN RAISE EXCEPTION 'Tu plan Pro incluye hasta 5 usuarios; actualiza a Enterprise para agregar más'; END IF;
   INSERT INTO public.organizacion_miembros(organizacion_id,user_id) VALUES(o.id,destino.id) ON CONFLICT(user_id) DO UPDATE SET activo=true;
  ELSIF p_accion='quitar_usuario' THEN
   UPDATE public.organizacion_miembros SET activo=false WHERE organizacion_id=o.id AND id=p_valor::uuid AND user_id<>o.propietario_id;
  ELSE RAISE EXCEPTION 'Acción no disponible'; END IF;
  IF o.segmento='transportista' THEN
   SELECT count(*) INTO n FROM public.organizacion_camiones WHERE organizacion_id=o.id;
   UPDATE public.organizaciones SET plan=CASE WHEN n<=1 THEN 'camionero_solitario' WHEN n<=20 THEN 'flota_mediana' ELSE 'flota_corporativa' END WHERE id=o.id;
  END IF;
 END IF;
 RETURN public.mi_membresia();
END $function$;
CREATE OR REPLACE FUNCTION public.gestionar_membresia_uf(p_accion text, p_valor text DEFAULT ''::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE o public.organizaciones%ROWTYPE;
BEGIN
 IF auth.uid() IS NULL OR NOT EXISTS(SELECT 1 FROM public.perfiles WHERE id=auth.uid() AND NOT bloqueado) THEN RAISE EXCEPTION 'Cuenta no disponible'; END IF;
 IF p_accion='plan' THEN
 SELECT * INTO o FROM public.organizaciones WHERE propietario_id=auth.uid() FOR UPDATE;
 IF NOT FOUND OR o.segmento<>'dador' OR p_valor NOT IN ('generador_starter','generador_pro') THEN RAISE EXCEPTION 'Coordina este plan por WhatsApp'; END IF;
 IF o.suscripcion_id IS NOT NULL THEN RAISE EXCEPTION 'Coordina el cambio de tu suscripción'; END IF;
 IF p_valor='generador_starter' AND (SELECT count(*) FROM public.organizacion_miembros WHERE organizacion_id=o.id AND activo)>1 THEN RAISE EXCEPTION 'Starter incluye un administrador'; END IF;
 IF p_valor='generador_pro' AND (SELECT count(*) FROM public.organizacion_miembros WHERE organizacion_id=o.id AND activo)>5 THEN RAISE EXCEPTION 'Tu plan Pro incluye hasta 5 usuarios; desactiva usuarios o mantén Enterprise'; END IF;
 UPDATE public.organizaciones SET plan_uf=p_valor,plan=CASE WHEN p_valor='generador_starter' THEN 'empresa_pyme' ELSE 'corporativo_premium' END WHERE id=o.id;
 ELSE PERFORM public.gestionar_membresia(p_accion,p_valor); END IF;
 RETURN public.mi_membresia_uf();
END $function$;