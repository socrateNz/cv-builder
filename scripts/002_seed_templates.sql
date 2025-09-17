-- Insert default CV templates
INSERT INTO public.cv_templates (name, description, is_premium, price) VALUES
('Moderne', 'Template moderne et épuré pour tous secteurs', false, 0),
('Professionnel', 'Template classique pour secteur corporate', false, 0),
('Créatif', 'Template coloré pour secteurs créatifs', true, 2500),
('Minimaliste', 'Template simple et élégant', true, 2500),
('Technique', 'Template optimisé pour développeurs/ingénieurs', true, 3000);
