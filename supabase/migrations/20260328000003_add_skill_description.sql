
-- Add description to skills table
alter table public.skills add column if not exists description text;

-- Update existing skills with detailed descriptions
update public.skills set description = 'Expert in Django framework for building robust and scalable backends. Proficient in ORM, authentication, and security.' where name = 'Django';
update public.skills set description = 'Building high-performance RESTful APIs using Django Rest Framework. Experienced in JWT, Serializers, and ViewSets.' where name = 'Django REST API';
update public.skills set description = 'Modern and semantic HTML5 along with advanced CSS3 for building beautiful, responsive web structures.' where name = 'HTML / CSS';
update public.skills set description = 'Utility-first CSS framework for rapid UI development. Expertise in custom configurations and responsive designs.' where name = 'TailwindCSS';
update public.skills set description = 'Building interactive user interfaces with React.js. Proficient in Hooks, Context API, and State Management.' where name = 'React.js';
update public.skills set description = 'Strong foundation in core JavaScript (ES6+), DOM manipulation, and asynchronous programming.' where name = 'JavaScript';
