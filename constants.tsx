
import { Pet } from './types';

export const PETS: Pet[] = [
  {
    id: '1',
    name: 'Luna',
    breed: 'Golden Retriever Mix',
    age: '2 years',
    gender: 'Female',
    distance: '1.2 miles',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAW0thzdLlKC-dTvWwoxbq7SykbWHq0f6FWmWYUl9TEyae_kfJYiTwWY_wpMch3BVRK3VnMA3JUeucMauC9PHD0eatxs3iTEXqqcYzq1nLCg0841QJ7fFeDoh07t5wrtrWAcQlXBR1bRR7k9cCgwpFfPtXfsTV4VhYrecxWUhT4bY_7dqTzZeNgqepL2i5_g3vW1bjYJQrCdJiuVJpIu3txlFeu0vJjWjKKFpyO1DX53dzg_4I_NqGwh1a5kiRC30jNmPN-Ix14rj5y',
    tags: ['New Arrival', 'Good with kids'],
    description: 'Luna is a bright, soulful spirit who was found as a stray in the outskirts of the city. Despite her humble beginnings, she has an incredible capacity for love and a temperament that is as golden as her coat.',
    status: 'Available'
  },
  {
    id: '2',
    name: 'Oliver',
    breed: 'Labrador Puppy',
    age: 'Puppy',
    gender: 'Male',
    distance: '0.5 miles',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDS2JnXIJpF-pn04gEoU4-i06aUOp0HeuTqzm68hEjC-jzqauJoTbeQUAIRPfZ2Pxl7OkZLu6d8pMztS5cLYZtHY9WgRGzsQWjfxa-IB8Vd0o8ueJG8t9fwNvSUj9fs24eolbCYlYLs1v3Qv0sbhwIGx3y_KeJ2yqYkE1swsNXLqgrnb4foEWLymQq7atzBI8FXqWmcHThnT3UzjhNdFRsnnJzHcUaiU4ZOWO664nkD7OXCWLflUaP0kiCFYXBUjsAjYCfErUMa_RpQ',
    tags: [],
    description: 'Oliver is full of energy and loves to play fetch. He is looking for an active family.',
    status: 'Available'
  },
  {
    id: '3',
    name: 'Bella',
    breed: 'Mixed Calico',
    age: '1 yr',
    gender: 'Female',
    distance: '2.1 miles',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtv-ddqM6osDjVpvsWYcPInq7wBCMtr9GCS86yLe8fpS5mlHZsMAa1vo3wukPqAVKEEBxuAejYBfw4pyTmuQ_DDqqh_l0vmKGNERbR5PnPwy90dgOwH2QAkiSoAyGUZbkklQh8vrj9vFybhRUajaKWDaNiTbBSHfU8Y6lJMKJQ2_4_UZTrDMzpnI3YUfdJu2M8EF0xV1-ICN9VTOhjnYzlTDsUBzm0Onqxgzfwblz2mYhNEyJTy8WnWT2miAUlTrDspiQcxMLRdaeg',
    tags: [],
    description: 'Bella is a sweet cat who loves quiet afternoons.',
    status: 'Available'
  },
  {
    id: '4',
    name: 'Charlie',
    breed: 'English Bulldog',
    age: '3 yrs',
    gender: 'Male',
    distance: '0.8 miles',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsJYP4ON7k-a24eC1qAyvfFzMhszNmEHTw5d8-8ZZg1OMFc0g600rmQjfRBhxkUwfsZCcijqvu70SUdrDLvhy_B1eDlI2Zwg84j6WysJhJoUvM2oMeNzEEon2xfNfDd52i5IFK6JAzj0MQJacFut0oJz8KIR42-yFbnTHQ5ZnzxLCeYR0U9mOWgWD8MxWp_KvKEgjniMeiEc0bbnRa4sHDckrK3-SLeJoy_PyAieo4T4rz37ouhdB1hOsTcyue5bn3kLvZTa6gGgsG',
    tags: ["Expert's Choice"],
    description: 'Charlie is a calm, friendly bulldog who enjoys short walks and long naps.',
    status: 'Available'
  }
];

export const IMAGES = {
  USER_AVATAR: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6rmIRwfwdVxhULpVZbFXXRsCaKWjzKAPQQxZFITv_WhZ3DywsHdZntGchiHc_sN4BBDZGiDUnEspSgQXSBVB8az4YjuDT70B_TCzd_eqpVq-dP9JoX3CU4SBLXw47FJ-7nTW5X5fuV1yeXC9FzmrkrL2R4r4axGBIYzjmbKpXU4JwrEmSoJ0E7RUgS7E5UuFbmglEOHmsk1vCofozGd_Et6wdAgwWiJaWCkIBGm5pDNwf7Qh0mwcoXSlMBvZi0yqitnpQPefuq6B8',
  SHELTER_AVATAR: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzbKMb4sd5BnYF5dWwK8msCBJA4f4QhNpYkOdELPz08Rdx4-0maj0JilC-AhAU2qFiuoKTvHXZ4sT197_GJJ4Y5Xccx99La58J9MIaVzpXMNEstKEWcC1zSg9KRrFV4bGTUEyTmyEKjwEnkX-YNhG-Rnc9JIFxNTsafqAF-1k_Bejm8OAnGlR6osBt3ul2ZWSkZRqcuQK537z6Ox1ep9ax-PGmqvhLEb0XU0fX78exjVjG_uaSVBkGfX7Vy37PtGKjLCGpS4u0EqEU'
};
