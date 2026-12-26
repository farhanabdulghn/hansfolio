<template>
  <section class="text-foreground mt-20 scroll-mt-24" id="projects">
    <div class="px-4 xl:px-16">
      <div class="mb-8 md:flex md:items-end md:justify-between gap-6" data-aos="fade-down">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-2">
            {{ t('kicker') }}
          </p>
          <h2 class="text-4xl font-bold text-foreground">{{ t("title") }}</h2>
        </div>
        <div class="flex flex-wrap gap-2 mt-5 md:mt-0" role="tablist" :aria-label="t('title')">
          <button
            v-for="category in categoryFilters"
            :key="category.value"
            role="tab"
            :aria-selected="selectedCategory === category.value"
            :class="[
              selectedCategory === category.value
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md shadow-primary/25 border-transparent'
                : 'bg-surface/70 text-foreground-muted border-surface-border hover:text-primary hover:border-primary/40',
            ]"
            class="px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            @click="selectedCategory = category.value"
          >
            {{ t(category.labelKey) }}
          </button>
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-if="filteredProjects.length === 0"
        class="glass-card rounded-2xl p-12 text-center my-8"
        data-aos="fade-up"
      >
        <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
          <PhFolder class="w-7 h-7" weight="duotone" aria-hidden="true" />
        </div>
        <h3 class="text-xl font-semibold text-foreground mb-2">{{ t('emptyState.title') }}</h3>
        <p class="text-foreground-muted max-w-md mx-auto mb-6">{{ t('emptyState.description') }}</p>
        <button
          type="button"
          class="btn-shine px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-medium text-sm hover:brightness-110 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          @click="selectedCategory = 'all'"
        >
          {{ t('emptyState.reset') }}
        </button>
      </div>

      <template v-else>
        <!-- Featured Hero Case Study (shown when viewing All) -->
        <article
          v-if="featuredProject"
          class="spotlight-surface glass-card rounded-3xl overflow-hidden mb-10 grid grid-cols-1 lg:grid-cols-12 group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-primary/15 hover:border-primary/40"
          data-aos="fade-up"
          @mousemove="onProjectMove"
          @click="openCaseStudy(featuredProject)"
        >
          <div class="spotlight-glow" aria-hidden="true"></div>
          <div class="lg:col-span-7 relative h-64 sm:h-80 lg:h-[420px] overflow-hidden img-skeleton">
            <img
              :src="featuredProject.image"
              :srcset="getImageSrcset(featuredProject.image)"
              sizes="(max-width: 1024px) 100vw, 58vw"
              :alt="featuredProject.title"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
              :class="loadedImages[featuredProject.slug] ? 'opacity-100' : 'opacity-0'"
              @load="onImageLoad(featuredProject.slug)"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none"></div>
            <span
              class="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-white"></span>
              {{ t('featuredBadge') }}
            </span>
          </div>
          <div class="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative">
            <div>
              <div class="flex items-center gap-3 text-xs font-medium text-foreground-muted mb-3">
                <span>{{ featuredProject.category }}</span>
                <span aria-hidden="true">&bull;</span>
                <span>{{ featuredProject.year }}</span>
              </div>
              <h3 class="text-2xl sm:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {{ featuredProject.title }}
              </h3>
              <p class="text-foreground-muted leading-relaxed mb-6">
                {{ t(`projectDescriptions.${featuredProject.slug}`) }}
              </p>
              <div class="flex flex-wrap gap-2 mb-6">
                <span
                  v-for="technology in featuredProject.technologies"
                  :key="technology"
                  class="text-xs font-medium px-3 py-1.5 rounded-full bg-surface-hover/80 border border-surface-border text-foreground"
                >
                  {{ technology }}
                </span>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-3 pt-4 border-t border-surface-border">
              <button
                type="button"
                class="btn-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold shadow-md shadow-primary/25 hover:brightness-110 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                @click.stop="openCaseStudy(featuredProject)"
              >
                {{ t('caseStudy.viewDetails') }}
                <PhArrowRight class="w-4 h-4" weight="bold" aria-hidden="true" />
              </button>
              <a
                v-if="featuredProject.webURL"
                :href="featuredProject.webURL"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-surface-border bg-surface/60 text-foreground text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                @click.stop
              >
                {{ t('caseStudy.visitStore') }}
              </a>
            </div>
          </div>
        </article>

        <!-- Remaining Projects Grid -->
        <ul
          class="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8"
          :class="featuredProject ? 'lg:grid-cols-2' : 'lg:grid-cols-2 xl:grid-cols-3'"
        >
          <li
            v-for="(project, index) in gridProjects"
            :key="project.slug"
            data-aos="fade-up"
            :data-aos-delay="(index % 2) * 80"
          >
            <div
              class="spotlight-surface h-full flex flex-col glass-card rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/15 hover:border-primary/50 cursor-pointer"
              @mousemove="onProjectMove"
              @click="openCaseStudy(project)"
            >
              <div class="spotlight-glow" aria-hidden="true"></div>
              <div class="h-56 sm:h-64 relative group overflow-hidden img-skeleton shrink-0">
                <img
                  :src="project.image"
                  :srcset="getImageSrcset(project.image)"
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  :alt="project.title"
                  loading="lazy"
                  decoding="async"
                  class="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  :class="loadedImages[project.slug] ? 'opacity-100' : 'opacity-0'"
                  @load="onImageLoad(project.slug)"
                />
                <div
                  class="overlay items-center justify-center gap-3 absolute inset-0 bg-overlay/0 hidden sm:group-hover:flex sm:group-hover:bg-overlay/75 transition-all duration-300"
                >
                  <a
                    v-if="project.webURL"
                    class="h-11 w-11 border-2 flex items-center justify-center rounded-full border-white/70 hover:border-white text-white/85 hover:text-white transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    :href="project.webURL"
                    target="_blank"
                    rel="noopener noreferrer"
                    :aria-label="`${t('caseStudy.visitStore')} — ${project.title}`"
                    @click.stop
                  >
                    <PhArrowSquareOut class="h-5 w-5" weight="bold" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    class="h-11 w-11 border-2 flex items-center justify-center rounded-full border-white/70 hover:border-white text-white/85 hover:text-white transition-transform duration-200 hover:scale-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    :aria-label="`${t('caseStudy.zoomImage')} — ${project.title}`"
                    @click.stop="openPreview(project)"
                  >
                    <PhEye class="h-5 w-5" weight="bold" aria-hidden="true" />
                  </button>
                </div>
                <span
                  class="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-overlay/65 text-white backdrop-blur-sm"
                >
                  {{ project.year }}
                </span>
              </div>
              <div class="text-foreground p-5 flex flex-col flex-1 relative">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {{ t('caseStudy.available') }}
                  </span>
                  <span class="text-xs text-foreground-muted">{{ project.category }}</span>
                </div>
                <h3 class="text-lg font-semibold leading-snug mb-2">
                  {{ project.title }}
                </h3>
                <p class="text-sm text-foreground-muted line-clamp-3 flex-1">
                  {{ t(`projectDescriptions.${project.slug}`) }}
                </p>
                <div class="flex flex-wrap gap-1.5 mt-4">
                  <span
                    v-for="technology in project.technologies"
                    :key="technology"
                    class="text-[11px] font-medium px-2.5 py-1 rounded-full bg-surface-hover/80 border border-surface-border text-foreground"
                  >
                    {{ technology }}
                  </span>
                </div>
                <div class="mt-4 pt-3 border-t border-surface-border flex items-center justify-between gap-2">
                  <button
                    type="button"
                    class="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-secondary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                    @click.stop="openCaseStudy(project)"
                  >
                    <span>{{ t('caseStudy.viewDetails') }}</span>
                    <PhArrowRight class="w-4 h-4" weight="bold" aria-hidden="true" />
                  </button>
                  <div class="flex items-center gap-1.5 sm:hidden">
                    <a
                      v-if="project.webURL"
                      :href="project.webURL"
                      target="_blank"
                      rel="noopener noreferrer"
                      :aria-label="`${t('caseStudy.visitStore')} — ${project.title}`"
                      class="h-8 w-8 rounded-full border border-surface-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      @click.stop
                    >
                      <PhArrowSquareOut class="w-4 h-4" weight="regular" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      :aria-label="`${t('caseStudy.zoomImage')} — ${project.title}`"
                      class="h-8 w-8 rounded-full border border-surface-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      @click.stop="openPreview(project)"
                    >
                      <PhEye class="w-4 h-4" weight="regular" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </template>
    </div>

    <!-- Case Study Detail Modal -->
    <Teleport to="body">
      <div
        v-if="activeCaseStudy"
        class="fixed inset-0 z-50 flex items-center justify-center bg-overlay/75 backdrop-blur-sm p-4 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`case-study-title-${activeCaseStudy.slug}`"
        @click.self="closeCaseStudy"
      >
        <div ref="caseStudyPanelRef"
          class="glass-card relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl my-auto max-h-[90vh] flex flex-col">
          <div class="absolute top-4 left-4 z-10 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-overlay/65 text-white text-xs font-semibold backdrop-blur-sm">
            <span>{{ activeProjectIndex + 1 }}</span>
            <span class="opacity-60">/</span>
            <span class="opacity-80">{{ projects.length }}</span>
          </div>
          <button
            type="button"
            class="absolute top-4 right-4 z-10 h-10 w-10 rounded-full bg-overlay/65 text-white hover:bg-overlay/90 flex items-center justify-center cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            :aria-label="t('caseStudy.close')"
            @click="closeCaseStudy"
          >
            <PhX class="w-5 h-5" weight="bold" aria-hidden="true" />
          </button>

          <div ref="caseStudyScrollRef" class="overflow-y-auto">
            <!-- Hero Image -->
            <div class="relative h-64 sm:h-80 md:h-96 bg-surface-hover overflow-hidden group cursor-zoom-in"
              @click="openPreview(activeCaseStudy, displayedCaseImage)">
              <img
                :src="displayedCaseImage"
                :srcset="getImageSrcset(displayedCaseImage)"
                sizes="(max-width: 896px) 100vw, 896px"
                :alt="activeCaseStudy.title"
                decoding="async"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <button
                type="button"
                class="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-overlay/70 text-white text-xs font-medium backdrop-blur-sm hover:bg-overlay/90 transition-colors cursor-pointer"
                @click.stop="openPreview(activeCaseStudy, displayedCaseImage)"
              >
                <PhMagnifyingGlassPlus class="w-4 h-4" weight="bold" aria-hidden="true" />
                {{ t('caseStudy.zoomImage') }}
              </button>
              <div class="absolute bottom-4 left-6 right-40 text-white">
                <span class="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/90 mb-2">
                  {{ activeCaseStudy.category }}
                </span>
                <h3 :id="`case-study-title-${activeCaseStudy.slug}`" class="text-2xl sm:text-3xl font-bold leading-tight">
                  {{ activeCaseStudy.title }}
                </h3>
              </div>
            </div>

            <!-- Body -->
            <div class="p-6 sm:p-8 space-y-6">
              <!-- Screenshot gallery (optional extra shots) -->
              <div v-if="activeCaseStudy.screenshots?.length" class="-mt-2">
                <p class="text-[11px] uppercase tracking-wider text-foreground-muted font-semibold mb-2">
                  {{ t('caseStudy.screenshots') }}
                </p>
                <div class="flex gap-3 overflow-x-auto pb-2">
                  <button
                    v-for="(shot, idx) in activeCaseStudy.screenshots"
                    :key="shot"
                    type="button"
                    class="shrink-0 w-28 h-20 rounded-lg overflow-hidden border-2 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    :class="idx === activeShotIndex
                      ? 'border-primary shadow-md shadow-primary/20'
                      : 'border-surface-border hover:border-primary/50 opacity-80 hover:opacity-100'"
                    :aria-label="`${t('caseStudy.screenshots')} ${idx + 1}`"
                    @click="activeShotIndex = idx"
                  >
                    <img
                      :src="shot"
                      :alt="`${activeCaseStudy.title} — ${idx + 1}`"
                      class="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </button>
                </div>
              </div>

              <!-- Metadata strip -->
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-6 border-b border-surface-border">
                <div>
                  <p class="text-[11px] uppercase tracking-wider text-foreground-muted font-semibold mb-1">
                    {{ t('caseStudy.role') }}
                  </p>
                  <p class="text-sm font-medium text-foreground">
                    {{ t(`projectDetails.${activeCaseStudy.slug}.role`) }}
                  </p>
                </div>
                <div>
                  <p class="text-[11px] uppercase tracking-wider text-foreground-muted font-semibold mb-1">
                    {{ t('caseStudy.year') }}
                  </p>
                  <p class="text-sm font-medium text-foreground">{{ activeCaseStudy.year }}</p>
                </div>
                <div>
                  <p class="text-[11px] uppercase tracking-wider text-foreground-muted font-semibold mb-1">
                    {{ t('caseStudy.category') }}
                  </p>
                  <p class="text-sm font-medium text-foreground">{{ activeCaseStudy.category }}</p>
                </div>
              </div>

              <!-- Overview -->
              <div>
                <h4 class="text-sm font-semibold uppercase tracking-wider text-primary mb-2">
                  {{ t('caseStudy.overview') }}
                </h4>
                <p class="text-foreground-muted leading-relaxed">
                  {{ t(`projectDetails.${activeCaseStudy.slug}.overview`) }}
                </p>
              </div>

              <!-- Highlights -->
              <div>
                <h4 class="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
                  {{ t('caseStudy.highlights') }}
                </h4>
                <ul class="space-y-2.5">
                  <li
                    v-for="(item, idx) in getHighlights(activeCaseStudy.slug)"
                    :key="idx"
                    class="flex items-start gap-3 text-sm text-foreground"
                  >
                    <span class="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary shrink-0"></span>
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>

              <!-- Tech stack -->
              <div>
                <h4 class="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
                  {{ t('caseStudy.techStack') }}
                </h4>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="technology in activeCaseStudy.technologies"
                    :key="technology"
                    class="text-xs font-medium px-3 py-1.5 rounded-full bg-surface-hover border border-surface-border text-foreground"
                  >
                    {{ technology }}
                  </span>
                </div>
              </div>

              <!-- Related projects -->
              <div v-if="relatedProjects.length" class="pt-2">
                <h4 class="text-sm font-semibold uppercase tracking-wider text-primary mb-3">
                  {{ t('caseStudy.related') }}
                </h4>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    v-for="related in relatedProjects"
                    :key="related.slug"
                    type="button"
                    class="flex items-center gap-3 p-2.5 rounded-2xl border border-surface-border bg-surface/50 hover:border-primary/50 hover:bg-surface-hover/70 transition-all text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    @click="openCaseStudy(related)"
                  >
                    <img
                      :src="related.image"
                      :srcset="getImageSrcset(related.image)"
                      sizes="64px"
                      :alt="related.title"
                      loading="lazy"
                      decoding="async"
                      class="w-16 h-12 rounded-xl object-cover shrink-0 bg-surface-hover"
                    />
                    <div class="min-w-0">
                      <p class="text-sm font-semibold text-foreground truncate">{{ related.title }}</p>
                      <p class="text-xs text-foreground-muted">{{ related.category }} &bull; {{ related.year }}</p>
                    </div>
                  </button>
                </div>
              </div>

              <!-- Footer actions -->
              <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-surface-border">
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-surface-border text-foreground text-xs sm:text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    :aria-label="t('caseStudy.previous')"
                    @click="goToAdjacentProject(-1)"
                  >
                    <PhCaretLeft class="w-4 h-4" weight="bold" aria-hidden="true" />
                    <span class="hidden sm:inline">{{ t('caseStudy.previous') }}</span>
                  </button>
                  <button
                    type="button"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-surface-border text-foreground text-xs sm:text-sm font-medium hover:border-primary/50 hover:text-primary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    :aria-label="t('caseStudy.next')"
                    @click="goToAdjacentProject(1)"
                  >
                    <span class="hidden sm:inline">{{ t('caseStudy.next') }}</span>
                    <PhCaretRight class="w-4 h-4" weight="bold" aria-hidden="true" />
                  </button>
                </div>
                <div class="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    class="px-5 py-2.5 rounded-full border border-surface-border text-foreground text-sm font-medium hover:bg-surface-hover transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    @click="closeCaseStudy"
                  >
                    {{ t('caseStudy.close') }}
                  </button>
                  <a
                    v-if="activeCaseStudy.webURL"
                    :href="activeCaseStudy.webURL"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-shine inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold shadow-md shadow-primary/25 hover:brightness-110 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {{ t('caseStudy.visitStore') }}
                    <PhArrowSquareOut class="w-4 h-4" weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Zoom Image Preview Modal -->
    <Teleport to="body">
      <div
        v-if="previewProject"
        class="fixed inset-0 z-[60] flex items-center justify-center bg-overlay/85 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="previewProject.title"
        @click.self="closePreview"
      >
        <div ref="previewPanelRef" class="relative max-w-3xl w-full mx-4">
          <button
            type="button"
            class="absolute -top-10 right-0 text-white hover:text-white/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded p-1"
            :aria-label="t('preview.close')"
            @click="closePreview"
          >
            <PhX class="w-6 h-6" weight="bold" aria-hidden="true" />
          </button>
          <div
            class="overflow-hidden max-h-[70vh] flex items-center justify-center rounded-xl select-none"
            :class="isDragging
              ? 'cursor-grabbing'
              : zoomLevel > 1
                ? 'cursor-grab'
                : 'cursor-default'"
            @wheel.prevent="onWheel"
            @mousedown="onMouseDown"
            @mousemove="onMouseMove"
            @mouseup="onMouseUp"
            @mouseleave="onMouseUp"
          >
            <img
              :src="previewImage"
              :alt="previewProject.title"
              :style="{
                transform: `scale(${zoomLevel}) translate(${translateX / zoomLevel}px, ${translateY / zoomLevel}px)`,
                transition: isDragging ? 'none' : 'transform 0.2s ease',
              }"
              class="rounded-xl object-contain max-h-[70vh] origin-center pointer-events-none"
              draggable="false"
            />
          </div>
          <p class="text-white text-center mt-3 text-lg font-semibold">
            {{ previewProject.title }}
          </p>
          <div class="flex items-center justify-center gap-3 mt-3">
            <button
              type="button"
              @click="zoomOut"
              :disabled="zoomLevel <= 0.5"
              :aria-label="t('preview.zoomOut')"
              class="h-9 w-9 flex items-center justify-center rounded-full border-2 border-white/60 hover:border-white text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <PhMinus class="w-4 h-4" weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              @click="zoomReset"
              class="px-3 py-1 rounded-full border-2 border-white/60 hover:border-white text-white text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {{ Math.round(zoomLevel * 100) }}%
            </button>
            <button
              type="button"
              @click="zoomIn"
              :disabled="zoomLevel >= 3"
              :aria-label="t('preview.zoomIn')"
              class="h-9 w-9 flex items-center justify-center rounded-full border-2 border-white/60 hover:border-white text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <PhPlus class="w-4 h-4" weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              @click="zoomReset"
              :disabled="zoomLevel === 1 && translateX === 0 && translateY === 0"
              :aria-label="t('preview.reset')"
              class="px-3 py-1 rounded-full border-2 border-white/60 hover:border-white text-white text-sm disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {{ t("preview.reset") }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import {
  PhArrowRight,
  PhArrowSquareOut,
  PhCaretLeft,
  PhCaretRight,
  PhEye,
  PhFolder,
  PhMagnifyingGlassPlus,
  PhMinus,
  PhPlus,
  PhX,
} from "@phosphor-icons/vue";
import Aos from "aos";
import { useSectionT } from "@/composables/useSectionT";
import { useFocusTrap } from "@/composables/useFocusTrap";

const t = useSectionT("latestProjectSection");
const { tm, rt } = useI18n();

interface Project {
  category: 'Mobile App' | 'Web Development';
  image: string;
  title: string;
  technologies: string[];
  webURL: string;
  slug: string;
  year: string;
  featured?: boolean;
  screenshots?: string[];
  order: number;
}

interface DragPosition {
  x: number;
  y: number;
}

type CategoryFilter = 'all' | 'Mobile App' | 'Web Development';

const categoryFilters: { value: CategoryFilter; labelKey: string }[] = [
  { value: 'all', labelKey: 'categories.all' },
  { value: 'Mobile App', labelKey: 'categories.mobileApp' },
  { value: 'Web Development', labelKey: 'categories.webDevelopment' },
];

const activeCaseStudy = ref<Project | null>(null);
const previewProject = ref<Project | null>(null);
const zoomLevel = ref(1);
const translateX = ref(0);
const translateY = ref(0);
const isDragging = ref(false);
const dragStart = ref<DragPosition>({ x: 0, y: 0 });
const activeShotIndex = ref(0);
const previewImage = ref('');
const caseStudyPanelRef = ref<HTMLElement | null>(null);
const caseStudyScrollRef = ref<HTMLElement | null>(null);
const previewPanelRef = ref<HTMLElement | null>(null);

useFocusTrap(caseStudyPanelRef, computed(() => activeCaseStudy.value !== null));
useFocusTrap(previewPanelRef, computed(() => previewProject.value !== null));

const getImageSrcset = (imagePath: string): string => {
  if (!imagePath.includes('/assets/images/projects/') || !imagePath.endsWith('.webp')) {
    return '';
  }
  const base = imagePath.slice(0, -'.webp'.length);
  return `${base}_800.webp 800w, ${base}_1200.webp 1200w`;
};

const activeProjectIndex = computed(() => {
  if (!activeCaseStudy.value) return -1;
  return projects.value.findIndex((p) => p.slug === activeCaseStudy.value?.slug);
});

const relatedProjects = computed(() => {
  if (!activeCaseStudy.value) return [];
  const currentIdx = activeProjectIndex.value;
  if (currentIdx === -1) return [];
  return projects.value
    .filter((p) => p.slug !== activeCaseStudy.value?.slug)
    .slice(0, 2);
});

const displayedCaseImage = computed(() => {
  const shots = activeCaseStudy.value?.screenshots;
  if (shots?.length) {
    return shots[activeShotIndex.value] ?? activeCaseStudy.value?.image ?? '';
  }
  return activeCaseStudy.value?.image ?? '';
});

const getHighlights = (slug: string): string[] => {
  const list = tm(`latestProjectSection.projectDetails.${slug}.highlights`) as unknown;
  if (!Array.isArray(list)) return [];
  return list.map((item) => (typeof item === 'string' ? item : rt(item)));
};

const openCaseStudy = (project: Project) => {
  activeShotIndex.value = 0;
  activeCaseStudy.value = project;
  nextTick(() => {
    caseStudyScrollRef.value?.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

const goToAdjacentProject = (direction: -1 | 1) => {
  if (!activeCaseStudy.value || !projects.value.length) return;
  const total = projects.value.length;
  const currentIdx = activeProjectIndex.value === -1 ? 0 : activeProjectIndex.value;
  const nextIdx = (currentIdx + direction + total) % total;
  const nextProject = projects.value[nextIdx];
  if (nextProject) {
    openCaseStudy(nextProject);
  }
};

const closeCaseStudy = () => {
  activeCaseStudy.value = null;
};

const openPreview = (project: Project, image?: string) => {
  previewProject.value = project;
  previewImage.value = image ?? project.image;
  zoomLevel.value = 1;
  translateX.value = 0;
  translateY.value = 0;
};

const closePreview = () => {
  previewProject.value = null;
  previewImage.value = '';
  zoomLevel.value = 1;
  translateX.value = 0;
  translateY.value = 0;
};

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    if (previewProject.value) {
      closePreview();
    } else if (activeCaseStudy.value) {
      closeCaseStudy();
    }
    return;
  }

  if (activeCaseStudy.value && !previewProject.value) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToAdjacentProject(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToAdjacentProject(1);
    }
  }
};

watch(
  () => Boolean(activeCaseStudy.value || previewProject.value),
  (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
  },
);

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  document.body.style.overflow = '';
});

const zoomIn = () => {
  if (zoomLevel.value < 3)
    zoomLevel.value = +(zoomLevel.value + 0.25).toFixed(2);
};

const zoomOut = () => {
  if (zoomLevel.value > 0.5)
    zoomLevel.value = +(zoomLevel.value - 0.25).toFixed(2);
};

const zoomReset = () => {
  zoomLevel.value = 1;
  translateX.value = 0;
  translateY.value = 0;
};

const onWheel = (e: WheelEvent) => {
  e.preventDefault();

  if (e.ctrlKey) {
    const delta = e.deltaY > 0 ? -0.15 : 0.15;
    const next = +(zoomLevel.value + delta).toFixed(2);
    zoomLevel.value = Math.min(3, Math.max(0.5, next));
  } else if (zoomLevel.value > 1) {
    translateX.value -= e.deltaX;
    translateY.value -= e.deltaY;
  }
};

const onMouseDown = (e: MouseEvent) => {
  if (zoomLevel.value <= 1) return;
  isDragging.value = true;
  dragStart.value = {
    x: e.clientX - translateX.value,
    y: e.clientY - translateY.value,
  };
};

const onMouseMove = (e: MouseEvent) => {
  if (!isDragging.value) return;
  translateX.value = e.clientX - dragStart.value.x;
  translateY.value = e.clientY - dragStart.value.y;
};

const onMouseUp = () => {
  isDragging.value = false;
};

const rawProjects: Omit<Project, 'order'>[] = [
  {
    category: "Mobile App",
    image: "/hansfolio/assets/images/projects/quran_al_barkah.webp",
    title: "Quran Al Barkah",
    technologies: ["Flutter", "Android"],
    webURL:
      "https://play.google.com/store/apps/details?id=com.gridiyansapps.quran_al_barkah&pcampaignid=web_share",
    slug: 'quranAlBarkah',
    year: '2024',
    featured: true,
  },
  {
    category: "Mobile App",
    image: "/hansfolio/assets/images/projects/aesline.webp",
    title: "AESLINE DISPLAY",
    technologies: ["Flutter", "Android TV", "Google TV"],
    webURL:
      "https://play.google.com/store/apps/details?id=io.aestech.aesline&pcampaignid=web_share",
    slug: 'aeslineDisplay',
    year: '2025',
  },
  {
    category: "Mobile App",
    image: "/hansfolio/assets/images/projects/qr_guest_book.webp",
    title: "QR Guest Book",
    technologies: ["Flutter", "Android"],
    webURL: "",
    slug: 'qrGuestBook',
    year: '2024',
  },
  {
    category: "Mobile App",
    image: "/hansfolio/assets/images/projects/benings_app.webp",
    title: "Benings App",
    technologies: ["Flutter", "Android", "iOS"],
    webURL: "",
    slug: 'beningsApp',
    year: '2024',
  },
  {
    category: "Mobile App",
    image: "/hansfolio/assets/images/projects/aestech.webp",
    title: "Aestech Customer App",
    technologies: ["Flutter", "Android", "iOS"],
    webURL: "",
    slug: 'aestechCustomer',
    year: '2025',
  },
];

const projects = ref<Project[]>(
  rawProjects.map((item, index) => ({
    ...item,
    order: index,
  })),
);

const selectedCategory = ref<CategoryFilter>("all");
const filteredProjects = computed(() => {
  if (selectedCategory.value === "all") {
    return projects.value;
  }
  return projects.value.filter(
    (project) =>
      project.category.toLowerCase() === selectedCategory.value.toLowerCase(),
  );
});

const featuredProject = computed(() => {
  if (selectedCategory.value !== 'all') return null;
  return filteredProjects.value.find((p) => p.featured) ?? null;
});

const gridProjects = computed(() => {
  if (!featuredProject.value) return filteredProjects.value;
  return filteredProjects.value.filter((p) => p.slug !== featuredProject.value?.slug);
});

watch(selectedCategory, async () => {
  await nextTick();
  Aos.refresh();
});

const loadedImages = reactive<Record<string, boolean>>({});
const onImageLoad = (slug: string) => {
  loadedImages[slug] = true;
};

const onProjectMove = (event: MouseEvent) => {
  if (
    !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }
  const el = event.currentTarget as HTMLElement | null;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
  el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
};
</script>
