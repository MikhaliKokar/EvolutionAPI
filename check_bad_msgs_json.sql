SELECT count(*) as bad_messages_json_null_count FROM "Message" WHERE "instanceId" = '387fbaa3-d255-4943-881e-9fdf6a0467a4' AND "message" = 'null'::jsonb;
