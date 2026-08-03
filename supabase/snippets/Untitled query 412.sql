SELECT u.email, p.role_id, r.name as role_name
FROM profiles p
JOIN auth.users u ON u.id = p.id
LEFT JOIN roles r ON r.id = p.role_id
