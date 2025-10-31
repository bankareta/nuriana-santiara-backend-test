SELECT 
	m.id as id_murid,
	m.name as name,
	p.status AS pendidikan_terakhir,
	m.time_create as time_create,
	p.time_create as time_update
FROM murid m
JOIN (
	SELECT id_murid, MAX(time_create) as max_time from pendidikan GROUP BY id_murid
) x on x.id_murid = m.id 
JOIN pendidikan p ON p.id_murid = x.id_murid AND p.time_create = x.max_time
ORDER BY m.id;