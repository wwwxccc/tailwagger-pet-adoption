-- Insert sample pets from constants.tsx
insert into public.pets (id, name, breed, age, gender, distance, image, tags, description, status)
values
  (
    '1dc46944-1111-4444-8888-000000000000',
    'Luna',
    'Golden Retriever Mix',
    '2 years',
    'Female',
    '1.2 miles',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAW0thzdLlKC-dTvWwoxbq7SykbWHq0f6FWmWYUl9TEyae_kfJYiTwWY_wpMch3BVRK3VnMA3JUeucMauC9PHD0eatxs3iTEXqqcYzq1nLCg0841QJ7fFeDoh07t5wrtrWAcQlXBR1bRR7k9cCgwpFfPtXfsTV4VhYrecxWUhT4bY_7dqTzZeNgqepL2i5_g3vW1bjYJQrCdJiuVJpIu3txlFeu0vJjWjKKFpyO1DX53dzg_4I_NqGwh1a5kiRC30jNmPN-Ix14rj5y',
    ARRAY['New Arrival', 'Good with kids'],
    'Luna is a bright, soulful spirit who was found as a stray in the outskirts of the city. Despite her humble beginnings, she has an incredible capacity for love and a temperament that is as golden as her coat.',
    'Available'
  ),
  (
    '1dc46944-2222-4444-8888-000000000000',
    'Oliver',
    'Labrador Puppy',
    'Puppy',
    'Male',
    '0.5 miles',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDS2JnXIJpF-pn04gEoU4-i06aUOp0HeuTqzm68hEjC-jzqauJoTbeQUAIRPfZ2Pxl7OkZLu6d8pMztS5cLYZtHY9WgRGzsQWjfxa-IB8Vd0o8ueJG8t9fwNvSUj9fs24eolbCYlYLs1v3Qv0sbhwIGx3y_KeJ2yqYkE1swsNXLqgrnb4foEWLymQq7atzBI8FXqWmcHThnT3UzjhNdFRsnnJzHcUaiU4ZOWO664nkD7OXCWLflUaP0kiCFYXBUjsAjYCfErUMa_RpQ',
    ARRAY[]::text[],
    'Oliver is full of energy and loves to play fetch. He is looking for an active family.',
    'Available'
  ),
  (
    '1dc46944-3333-4444-8888-000000000000',
    'Bella',
    'Mixed Calico',
    '1 yr',
    'Female',
    '2.1 miles',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAtv-ddqM6osDjVpvsWYcPInq7wBCMtr9GCS86yLe8fpS5mlHZsMAa1vo3wukPqAVKEEBxuAejYBfw4pyTmuQ_DDqqh_l0vmKGNERbR5PnPwy90dgOwH2QAkiSoAyGUZbkklQh8vrj9vFybhRUajaKWDaNiTbBSHfU8Y6lJMKJQ2_4_UZTrDMzpnI3YUfdJu2M8EF0xV1-ICN9VTOhjnYzlTDsUBzm0Onqxgzfwblz2mYhNEyJTy8WnWT2miAUlTrDspiQcxMLRdaeg',
    ARRAY[]::text[],
    'Bella is a sweet cat who loves quiet afternoons.',
    'Available'
  ),
  (
    '1dc46944-4444-4444-8888-000000000000',
    'Charlie',
    'English Bulldog',
    '3 yrs',
    'Male',
    '0.8 miles',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCsJYP4ON7k-a24eC1qAyvfFzMhszNmEHTw5d8-8ZZg1OMFc0g600rmQjfRBhxkUwfsZCcijqvu70SUdrDLvhy_B1eDlI2Zwg84j6WysJhJoUvM2oMeNzEEon2xfNfDd52i5IFK6JAzj0MQJacFut0oJz8KIR42-yFbnTHQ5ZnzxLCeYR0U9mOWgWD8MxWp_KvKEgjniMeiEc0bbnRa4sHDckrK3-SLeJoy_PyAieo4T4rz37ouhdB1hOsTcyue5bn3kLvZTa6gGgsG',
    ARRAY['Expert''s Choice'],
    'Charlie is a calm, friendly bulldog who enjoys short walks and long naps.',
    'Available'
  )
on conflict (id) do nothing;
