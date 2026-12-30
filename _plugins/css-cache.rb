# Gives the stylesheet a new address whenever its content changes, so that browsers fetch it again.
# The filter in jekyll-cache-bust reads assets/_sass, but the Sass files of this site are in _sass:
# the address never changed, and returning visitors could see a new page with the old styles.
require 'digest/md5'
require 'jekyll-cache-bust'

module Jekyll
  module CacheBust
    def bust_css_cache(file_name)
      site = @context.registers[:site]
      sources = Dir.glob(['_sass/**/*.scss', 'assets/css/main.scss'], base: site.source)
      content = sources.map { |path| File.binread(File.join(site.source, path)) }
      # main.scss also takes max_width from _config.yml
      "#{file_name}?v=#{Digest::MD5.hexdigest([site.config['max_width'], *content].join)}"
    end
  end
end
