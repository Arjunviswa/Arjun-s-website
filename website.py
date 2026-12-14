import os
from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    partners_dir = os.path.join(app.static_folder, 'images', 'Partners')
    allowed_ext = ('.png', '.jpg', '.jpeg', '.svg', '.webp', '.gif')
    partner_logos = sorted([
        f for f in os.listdir(partners_dir)
        if f.lower().endswith(allowed_ext)
    ]) if os.path.exists(partners_dir) else []
    return render_template('index.html', partner_logos=partner_logos)

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/projects')
def projects():
    return render_template('projects.html')

@app.route('/publications')
def publications():
    return render_template('publications.html')

@app.route('/publications/research-articles') 
def research_articles():
    return render_template('research_articles.html')

@app.route('/publications/proceedings')
def proceedings():
    return render_template('proceedings.html')

@app.route('/publications/book_chapters')
def book_chapters():
    return render_template('book_chapters.html')

@app.route('/publications/books')
def books():
    return render_template('books.html')

@app.route('/publications/assessment_report')
def assessment_report():
    return render_template('assessment_report.html')

@app.route('/collabrations')
def collabrations():
    return render_template('collabrations.html')

@app.route('/outreach')
def outreach():
    return render_template('outreach.html')

@app.route('/outreach/media')
def outreach_media():
    return render_template('media.html')

@app.route('/outreach/training')
def outreach_training():
    return render_template('training.html')

@app.route('/outreach/awareness')
def outreach_awareness():
    return render_template('awareness.html')

@app.route('/fieldwork')
def fieldwork():
    return render_template('fieldwork.html')

@app.route('/fieldwork/trips')
def fieldwork_trips():
    return render_template('trips.html')

@app.route('/fieldwork/gallery')
def fieldwork_gallery():
    return render_template('gallery.html')

@app.route('/fieldwork/maps')
def fieldwork_maps():
    return render_template('maps.html')

if __name__ == '__main__':
    app.run(debug=True)